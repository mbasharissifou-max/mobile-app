import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  Modal,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetServiceByIdQuery,
  useGetMarketplaceConfigQuery,
  useBookServiceMutation,
  useSyncBookingPaymentMutation,
  type CustomerBooking,
} from '@/features/marketplace/services/marketplaceApi';
import { useStripeCheckout } from '@/features/marketplace/hooks/useStripeCheckout';
import { useGetOrCreateConversationMutation } from '@/features/messaging/services/messagingApi';
import { useToast } from '@/shared/hooks/useToast';
import { ROUTES } from '@/constants/routes';
import { CustomCalendar } from '@/features/auth/components/CustomCalendar';
import { useKeyboardHeight } from '@/shared/hooks/useKeyboardHeight';

const PRICE_SUFFIX: Record<string, string> = {
  hourly: '/ hour',
  fixed: '',
  custom_quote: 'starting price',
};

function errorMessage(err: unknown, fallback: string): string {
  if (err && typeof err === 'object' && 'message' in err) {
    const m = (err as { message?: unknown }).message;
    if (typeof m === 'string' && m) return m;
  }
  return fallback;
}

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const keyboardHeight = useKeyboardHeight();

  const { data: service, isLoading } = useGetServiceByIdQuery(id as string, { skip: !id });
  const { data: config } = useGetMarketplaceConfigQuery();
  const [bookService] = useBookServiceMutation();
  const [syncPayment] = useSyncBookingPaymentMutation();
  const [openConversation, { isLoading: openingChat }] = useGetOrCreateConversationMutation();
  const checkout = useStripeCheckout();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('');
  const [hours, setHours] = useState(2);
  const [contactPhone, setContactPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [step, setStep] = useState<'details' | 'confirmed'>('details');
  const [paying, setPaying] = useState(false);
  const [booked, setBooked] = useState<CustomerBooking | null>(null);

  if (isLoading || !service) {
    return (
      <ScreenWrapper safeTop safeBottom>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1E3A8A" />
        </View>
      </ScreenWrapper>
    );
  }

  const isHourly = service.pricingType === 'hourly';
  const isQuote = service.pricingType === 'custom_quote';
  const maxHours = config?.maxHours ?? 24;
  const quantity = isHourly ? hours : 1;
  const total = Number(service.price) * quantity;
  const paymentsOn = !!config?.enabled;

  const displayScheduledDate = scheduledDate
    ? new Date(scheduledDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  async function handleMessageProvider() {
    if (!service?.provider?.userId) return;
    try {
      const conversation = await openConversation({
        participantIds: [service.provider.userId],
      }).unwrap();
      router.push(ROUTES.MILITARY.CHAT(conversation.id) as never);
    } catch (err) {
      toast.error('Could not open chat', errorMessage(err, 'Please try again.'));
    }
  }

  async function handlePay() {
    if (!service) return;
    if (!contactPhone.trim()) {
      toast.error('Phone number needed', 'The provider needs a number to reach you.');
      return;
    }
    setPaying(true);
    try {
      const { booking, payment } = await bookService({
        listingId: service.id,
        dto: {
          // Noon local time, so the date can't shift across time zones.
          scheduledDate: scheduledDate
            ? new Date(scheduledDate + 'T12:00:00').toISOString()
            : undefined,
          quantity: isHourly ? hours : undefined,
          contactPhone: contactPhone.trim(),
          customerAddress: customerAddress.trim() || undefined,
          notes: notes.trim() || undefined,
        },
      }).unwrap();

      const result = await checkout(payment);
      if (result.status === 'cancelled') {
        toast.info('Payment cancelled', 'You were not charged.');
        return;
      }
      if (result.status === 'failed') {
        toast.error('Payment failed', result.message);
        return;
      }

      // The server checks the payment with Stripe before confirming.
      const confirmed = await syncPayment(booking.id).unwrap();
      setBooked(confirmed);
      setStep('confirmed');
    } catch (err) {
      toast.error('Booking failed', errorMessage(err, 'Could not start the booking.'));
    } finally {
      setPaying(false);
    }
  }

  const provider = service.provider;

  return (
    <ScreenWrapper scrollable contentPadding={16} safeTop safeBottom>
      <View style={styles.container}>
        <View style={styles.navRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </Pressable>
          <Text style={styles.categoryBadge}>{service.category.toUpperCase()}</Text>
        </View>

        <View style={styles.headerCard}>
          <Text style={styles.title}>{service.title}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>${Number(service.price).toFixed(2)}</Text>
            {!!PRICE_SUFFIX[service.pricingType] && (
              <Text style={styles.pricingType}>{PRICE_SUFFIX[service.pricingType]}</Text>
            )}
          </View>
          {!!service.location && (
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={14} color="#64748B" />
              <Text style={styles.locationText}>{service.location}</Text>
            </View>
          )}
        </View>

        {provider && (
          <View style={styles.card}>
            <Text style={styles.cardHeading}>Service Provider</Text>
            <View style={styles.providerRow}>
              <View style={styles.providerAvatar}>
                <Ionicons name="business" size={24} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.providerName}>{provider.businessName}</Text>
                  {provider.isVerified && (
                    <Ionicons name="shield-checkmark" size={16} color="#059669" />
                  )}
                </View>
                <Text style={styles.ratingText}>
                  {provider.rating != null
                    ? `★ ${provider.rating.toFixed(1)} (${provider.reviewCount} reviews)`
                    : 'New on HouseOps'}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={handleMessageProvider}
              disabled={openingChat}
              style={styles.contactBtn}
            >
              <Ionicons name="chatbubble-ellipses-outline" size={16} color="#1E3A8A" />
              <Text style={styles.contactBtnText}>
                {openingChat ? 'Opening chat…' : 'Message Provider'}
              </Text>
            </Pressable>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardHeading}>Service Details</Text>
          <Text style={styles.description}>{service.description}</Text>
          {service.features.length > 0 && (
            <View style={styles.featuresList}>
              {service.features.map((feat, idx) => (
                <View key={idx} style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={16} color="#059669" />
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {!isQuote && (
          <View style={styles.guaranteeBox}>
            <Ionicons name="lock-closed-outline" size={20} color="#1E3A8A" />
            <View style={{ flex: 1 }}>
              <Text style={styles.guaranteeTitle}>Protected payment</Text>
              <Text style={styles.guaranteeSub}>
                Paid securely through Stripe. HouseOps holds your payment and only pays the
                provider after the job is done. Free cancellation up to{' '}
                {config?.freeCancelHours ?? 24} hours before your booking.
              </Text>
            </View>
          </View>
        )}

        <View style={styles.actionFooter}>
          {isQuote ? (
            <Pressable onPress={handleMessageProvider} style={styles.bookBtn}>
              <Ionicons name="chatbubbles-outline" size={18} color="#FFFFFF" />
              <Text style={styles.bookBtnText}>Request a Quote</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={() => {
                setStep('details');
                setIsModalOpen(true);
              }}
              disabled={!paymentsOn}
              style={[styles.bookBtn, !paymentsOn && { opacity: 0.5 }]}
            >
              <Ionicons name="calendar-outline" size={18} color="#FFFFFF" />
              <Text style={styles.bookBtnText}>
                {paymentsOn ? 'Book & Pay' : 'Booking unavailable right now'}
              </Text>
            </Pressable>
          )}
        </View>

        <Modal
          visible={isModalOpen}
          animationType="slide"
          transparent
          onRequestClose={() => !paying && setIsModalOpen(false)}
        >
          <View
            style={[styles.modalOverlay, keyboardHeight > 0 && { paddingBottom: keyboardHeight }]}
          >
            <View style={[styles.modalContent, keyboardHeight > 0 && { maxHeight: '65%' }]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {step === 'details' ? 'Book this service' : 'Booking confirmed!'}
                </Text>
                <Pressable onPress={() => !paying && setIsModalOpen(false)}>
                  <Ionicons name="close" size={22} color="#0F172A" />
                </Pressable>
              </View>

              {step === 'details' && (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  contentContainerStyle={{ paddingBottom: 24 }}
                >
                  <Text style={styles.inputLabel}>Date</Text>
                  <Pressable
                    onPress={() => setShowDatePicker(true)}
                    style={[styles.modalInput, styles.dateTrigger]}
                  >
                    <Ionicons
                      name="calendar-outline"
                      size={18}
                      color="#163B73"
                      style={{ marginRight: 8 }}
                    />
                    <Text
                      style={[
                        styles.dateTriggerText,
                        !displayScheduledDate && styles.dateTriggerPlaceholder,
                      ]}
                      numberOfLines={1}
                    >
                      {displayScheduledDate || 'Select a date'}
                    </Text>
                    <Ionicons
                      name="chevron-down"
                      size={16}
                      color="#94A3B8"
                      style={{ marginLeft: 'auto' }}
                    />
                  </Pressable>

                  {isHourly && (
                    <>
                      <Text style={styles.inputLabel}>Hours</Text>
                      <View style={[styles.modalInput, styles.dateTrigger]}>
                        <Pressable
                          onPress={() => setHours((h) => Math.max(1, h - 1))}
                          hitSlop={10}
                        >
                          <Ionicons name="remove-circle-outline" size={24} color="#163B73" />
                        </Pressable>
                        <Text style={[styles.dateTriggerText, { flex: 1, textAlign: 'center' }]}>
                          {hours} {hours === 1 ? 'hour' : 'hours'}
                        </Text>
                        <Pressable
                          onPress={() => setHours((h) => Math.min(maxHours, h + 1))}
                          hitSlop={10}
                        >
                          <Ionicons name="add-circle-outline" size={24} color="#163B73" />
                        </Pressable>
                      </View>
                    </>
                  )}

                  <Text style={styles.inputLabel}>Contact Phone Number *</Text>
                  <TextInput
                    value={contactPhone}
                    onChangeText={setContactPhone}
                    placeholder="(555) 000-0000"
                    placeholderTextColor="#94A3B8"
                    keyboardType="phone-pad"
                    style={styles.modalInput}
                  />

                  <Text style={styles.inputLabel}>Service Address</Text>
                  <TextInput
                    value={customerAddress}
                    onChangeText={setCustomerAddress}
                    placeholder="Where the service should happen"
                    placeholderTextColor="#94A3B8"
                    style={styles.modalInput}
                  />

                  <Text style={styles.inputLabel}>Notes for the provider</Text>
                  <TextInput
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Gate access, pets, preferred time…"
                    placeholderTextColor="#94A3B8"
                    multiline
                    numberOfLines={3}
                    style={[styles.modalInput, { height: 75, textAlignVertical: 'top' }]}
                  />

                  <View style={styles.summaryBox}>
                    {isHourly && (
                      <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>
                          ${Number(service.price).toFixed(2)} × {hours} hours
                        </Text>
                        <Text style={styles.summaryVal}>${total.toFixed(2)}</Text>
                      </View>
                    )}
                    <View style={styles.summaryRow}>
                      <Text style={[styles.summaryLabel, { fontWeight: '700' }]}>Total</Text>
                      <Text style={[styles.summaryVal, { fontWeight: '800' }]}>
                        ${total.toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    onPress={handlePay}
                    disabled={paying}
                    style={[styles.modalBtn, paying && { opacity: 0.7 }]}
                  >
                    {paying ? (
                      <ActivityIndicator color="#FFFFFF" />
                    ) : (
                      <Text style={styles.modalBtnText}>Pay ${total.toFixed(2)}</Text>
                    )}
                  </Pressable>
                </ScrollView>
              )}

              {step === 'confirmed' && (
                <View style={{ alignItems: 'center', paddingVertical: 16 }}>
                  <Ionicons name="checkmark-circle" size={64} color="#059669" />
                  <Text style={styles.successTitle}>
                    {booked?.status === 'confirmed' ? 'You’re booked!' : 'Payment received'}
                  </Text>
                  <Text style={styles.successSub}>
                    {booked?.status === 'confirmed'
                      ? `${provider?.businessName ?? 'The provider'} has been notified. We hold your payment until the job is done.`
                      : 'We’re confirming your payment with Stripe. Your booking will update in a moment.'}
                  </Text>
                  <Pressable
                    onPress={() => {
                      setIsModalOpen(false);
                      router.push(ROUTES.MILITARY.SERVICE_BOOKINGS as never);
                    }}
                    style={[styles.modalBtn, { alignSelf: 'stretch', marginTop: 16 }]}
                  >
                    <Text style={styles.modalBtnText}>View booking</Text>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </Modal>

        <CustomCalendar
          visible={showDatePicker}
          onClose={() => setShowDatePicker(false)}
          selectedDate={scheduledDate ? new Date(scheduledDate + 'T12:00:00') : null}
          onSelectDate={(d) => {
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            setScheduledDate(`${y}-${m}-${day}`);
            setShowDatePicker(false);
          }}
          minimumDate={new Date()}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadge: {
    backgroundColor: '#EFF6FF',
    color: '#1E3A8A',
    fontWeight: '700',
    fontSize: 11,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 8,
    gap: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E3A8A',
  },
  pricingType: {
    fontSize: 13,
    color: '#64748B',
    textTransform: 'uppercase',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#64748B',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  providerRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  providerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  providerCategory: {
    fontSize: 11,
    color: '#64748B',
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D97706',
    marginTop: 2,
  },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  contactBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  description: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
  featuresList: {
    marginTop: 12,
    gap: 6,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureText: {
    fontSize: 12,
    color: '#334155',
  },
  guaranteeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 14,
    gap: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  guaranteeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  guaranteeSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 15,
  },
  actionFooter: {
    marginTop: 10,
  },
  bookBtn: {
    backgroundColor: '#1E3A8A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
  },
  bookBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
    marginTop: 8,
  },
  modalInput: {
    height: 44,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  cardInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
    height: '100%',
    padding: 0,
  },
  testHintBox: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    padding: 10,
    gap: 8,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  testHintText: {
    fontSize: 11,
    color: '#1E40AF',
    flex: 1,
    lineHeight: 16,
  },
  backStepBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 6,
    marginTop: 6,
  },
  backStepText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  dateTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateTriggerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  dateTriggerPlaceholder: {
    fontWeight: '400',
    color: '#94A3B8',
  },
  summaryBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    marginVertical: 14,
    gap: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  summaryVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  modalBtn: {
    height: 46,
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  modalBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  stripeCardBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    padding: 12,
    gap: 10,
  },
  stripeMethodTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  stripeMethodSub: {
    fontSize: 11,
    color: '#64748B',
  },
  successTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#059669',
    marginTop: 10,
  },
  successSub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
});
