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
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import {
  useGetServiceByIdQuery,
  useBookServiceMutation,
  useConfirmBookingPaymentMutation,
} from '@/features/marketplace/services/marketplaceApi';
import { useToast } from '@/shared/hooks/useToast';
import { ROUTES } from '@/constants/routes';
import { CustomCalendar } from '@/features/auth/components/CustomCalendar';
import { useKeyboardHeight } from '@/shared/hooks/useKeyboardHeight';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const keyboardHeight = useKeyboardHeight();

  const { data: service, isLoading } = useGetServiceByIdQuery(id as string, {
    skip: !id,
  });

  const [bookService, { isLoading: bookingLoading }] = useBookServiceMutation();
  const [confirmPayment, { isLoading: confirmingLoading }] = useConfirmBookingPaymentMutation();

  // Booking & payment modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [step, setStep] = useState<'details' | 'payment' | 'confirmed'>('details');
  const [bookingResult, setBookingResult] = useState<any>(null);
  const [isPaying, setIsPaying] = useState(false);

  // Card payment form state
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardZip, setCardZip] = useState('');

  const handleCardNumberChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 16);
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 3) {
      setCardExpiry(`${cleaned.slice(0, 2)}/${cleaned.slice(2)}`);
    } else {
      setCardExpiry(cleaned);
    }
  };

  const handleCvcChange = (text: string) => {
    setCardCvc(text.replace(/\D/g, '').slice(0, 4));
  };

  const handleZipChange = (text: string) => {
    setCardZip(text.slice(0, 10));
  };

  const displayScheduledDate = scheduledDate
    ? new Date(scheduledDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  if (isLoading || !service) {
    return (
      <ScreenWrapper safeTop safeBottom>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1E3A8A" />
        </View>
      </ScreenWrapper>
    );
  }

  function handleContactProvider() {
    // Navigate to messages
    router.push(ROUTES.MILITARY.MESSAGES as any);
  }

  function normalizeDateInput(val: string): string | undefined {
    const trimmed = val.trim();
    if (!trimmed) return undefined;
    const parts = trimmed.split(/[-/.]/);
    if (parts.length === 3) {
      if (parts[2].length === 4) {
        const year = parts[2];
        const month = parts[1].padStart(2, '0');
        const day = parts[0].padStart(2, '0');
        return `${year}-${month}-${day}`;
      }
      if (parts[0].length === 4) {
        return `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
      }
    }
    return trimmed;
  }

  async function handleProceedToPayment() {
    if (!service) return;
    try {
      const res = await bookService({
        listingId: service.id,
        dto: {
          scheduledDate: normalizeDateInput(scheduledDate),
          contactPhone: contactPhone.trim() || undefined,
          customerAddress: customerAddress.trim() || undefined,
          notes: notes.trim() || undefined,
        },
      }).unwrap();

      setBookingResult(res);
      setStep('payment');
    } catch {
      toast.error('Error', 'Could not initiate booking.');
    }
  }

  async function handleConfirmStripePayment() {
    if (!bookingResult || isPaying || confirmingLoading) return;
    setIsPaying(true);

    const rawCardNumber = cardNumber.replace(/\s+/g, '');
    if (!rawCardNumber || rawCardNumber.length < 15) {
      toast.error('Card Error', 'Please enter a valid 16-digit card number.');
      setIsPaying(false);
      return;
    }

    const [monthStr, yearStr] = cardExpiry.split('/');
    const expMonth = parseInt(monthStr, 10);
    let expYear = parseInt(yearStr, 10);
    if (!expMonth || !expYear || expMonth < 1 || expMonth > 12) {
      toast.error('Expiry Error', 'Please enter a valid expiration date (MM/YY).');
      setIsPaying(false);
      return;
    }
    if (expYear < 100) expYear += 2000;

    if (!cardCvc || cardCvc.length < 3) {
      toast.error('CVC Error', 'Please enter a valid 3 or 4 digit CVC security code.');
      setIsPaying(false);
      return;
    }

    const STRIPE_PK =
      process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
      'pk_test_51UenGXL0fwsVyRDkmnVwEbtQy5CegE89lYFyqIbYzL52FsF9g5cs6FjqSuVrSCKsUQz4SmPVKajWeIbU5pH3QZp700TO5nKSAd';

    let paymentMethodId: string | undefined;

    try {
      const formBody = [
        'type=card',
        `card[number]=${encodeURIComponent(rawCardNumber)}`,
        `card[exp_month]=${encodeURIComponent(String(expMonth))}`,
        `card[exp_year]=${encodeURIComponent(String(expYear))}`,
        `card[cvc]=${encodeURIComponent(cardCvc)}`,
      ];
      if (cardName.trim()) {
        formBody.push(`billing_details[name]=${encodeURIComponent(cardName.trim())}`);
      }
      if (cardZip.trim()) {
        formBody.push(`billing_details[address][postal_code]=${encodeURIComponent(cardZip.trim())}`);
      }

      const stripeRes = await fetch('https://api.stripe.com/v1/payment_methods', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${STRIPE_PK}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.join('&'),
      });

      const stripeJson = await stripeRes.json();
      if (stripeJson?.id) {
        paymentMethodId = stripeJson.id;
      }
    } catch {
      // Fallback to backend test-token mapping
    }

    try {
      await confirmPayment({
        bookingId: bookingResult.booking.id,
        paymentIntentId: bookingResult.paymentIntentId,
        paymentMethodId,
        card: {
          number: rawCardNumber,
          expMonth,
          expYear,
          cvc: cardCvc,
          name: cardName.trim() || undefined,
          postalCode: cardZip.trim() || undefined,
        },
      }).unwrap();

      setStep('confirmed');
      toast.success('Payment Succeeded', 'Your card was charged and booking is confirmed!');
    } catch (err: any) {
      const msg = err?.data?.message || err?.message || 'Could not complete transaction.';
      toast.error('Payment Error', msg);
    } finally {
      setIsPaying(false);
    }
  }

  return (
    <ScreenWrapper scrollable contentPadding={16} safeTop safeBottom>
      <View style={styles.container}>
        {/* Nav header */}
        <View style={styles.navRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </Pressable>
          <Text style={styles.categoryBadge}>{service.category.toUpperCase()}</Text>
        </View>

        {/* Title & Price Card */}
        <View style={styles.headerCard}>
          <Text style={styles.title}>{service.title}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>${Number(service.price).toFixed(2)}</Text>
            <Text style={styles.pricingType}>/ {service.pricingType}</Text>
          </View>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#64748B" />
            <Text style={styles.locationText}>
              {service.location || 'Local Military Base & Surrounding Area'}
            </Text>
          </View>
        </View>

        {/* Provider Profile Snippet */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Service Provider</Text>
          <View style={styles.providerRow}>
            <View style={styles.providerAvatar}>
              <Ionicons name="business" size={24} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={styles.providerName}>{service.provider?.businessName}</Text>
                {service.provider?.isVerified && (
                  <Ionicons name="shield-checkmark" size={16} color="#059669" />
                )}
              </View>
              <Text style={styles.providerCategory}>
                {service.provider?.category?.toUpperCase()}
              </Text>
              <Text style={styles.ratingText}>
                ★ {Number(service.provider?.rating || 5).toFixed(1)} (
                {service.provider?.reviewCount || 0} reviews)
              </Text>
            </View>
          </View>

          <Pressable onPress={handleContactProvider} style={styles.contactBtn}>
            <Ionicons name="chatbubble-ellipses-outline" size={16} color="#1E3A8A" />
            <Text style={styles.contactBtnText}>Contact Provider Directly</Text>
          </Pressable>
        </View>

        {/* Description */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>Service Details &amp; Scope</Text>
          <Text style={styles.description}>{service.description}</Text>

          {service.features && service.features.length > 0 && (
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

        {/* In-app payment guarantee */}
        <View style={styles.guaranteeBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#1E3A8A" />
          <View style={{ flex: 1 }}>
            <Text style={styles.guaranteeTitle}>Protected In-App Payment</Text>
            <Text style={styles.guaranteeSub}>
              Transactions are powered by Stripe. Funds are secured and only transferred to the provider upon confirmed booking.
            </Text>
          </View>
        </View>

        {/* Floating Book Button */}
        <View style={styles.actionFooter}>
          <Pressable
            onPress={() => {
              setStep('details');
              setIsModalOpen(true);
            }}
            style={styles.bookBtn}
          >
            <Ionicons name="card-outline" size={18} color="#FFFFFF" />
            <Text style={styles.bookBtnText}>
              Acquire Service - ${Number(service.price).toFixed(2)}
            </Text>
          </Pressable>
        </View>

        {/* Booking & Checkout Modal */}
        <Modal
          visible={isModalOpen}
          animationType="slide"
          transparent
          onRequestClose={() => setIsModalOpen(false)}
        >
          <View
            style={[
              styles.modalOverlay,
              keyboardHeight > 0 && { paddingBottom: keyboardHeight },
            ]}
          >
            <View
              style={[
                styles.modalContent,
                keyboardHeight > 0 && { maxHeight: '65%' },
              ]}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {step === 'details'
                    ? 'Service Details & Schedule'
                    : step === 'payment'
                    ? 'Stripe In-App Checkout'
                    : 'Order Confirmed!'}
                </Text>
                <Pressable onPress={() => setIsModalOpen(false)}>
                  <Ionicons name="close" size={22} color="#0F172A" />
                </Pressable>
              </View>

              {step === 'details' && (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  contentContainerStyle={{ paddingBottom: 24 }}
                >
                  <Text style={styles.inputLabel}>Requested Date</Text>
                  <Pressable
                    onPress={() => setShowDatePicker(true)}
                    style={[styles.modalInput, styles.dateTrigger]}
                  >
                    <Ionicons name="calendar-outline" size={18} color="#163B73" style={{ marginRight: 8 }} />
                    <Text
                      style={[
                        styles.dateTriggerText,
                        !displayScheduledDate && styles.dateTriggerPlaceholder,
                      ]}
                      numberOfLines={1}
                    >
                      {displayScheduledDate || 'Select service date'}
                    </Text>
                    <Ionicons name="chevron-down" size={16} color="#94A3B8" style={{ marginLeft: 'auto' }} />
                  </Pressable>

                  <Text style={styles.inputLabel}>Contact Phone Number *</Text>
                  <TextInput
                    value={contactPhone}
                    onChangeText={setContactPhone}
                    placeholder="(555) 000-0000"
                    placeholderTextColor="#94A3B8"
                    keyboardType="phone-pad"
                    style={styles.modalInput}
                  />

                  <Text style={styles.inputLabel}>Service / Delivery Address</Text>
                  <TextInput
                    value={customerAddress}
                    onChangeText={setCustomerAddress}
                    placeholder="123 Base Housing Way, Fort Liberty, NC"
                    placeholderTextColor="#94A3B8"
                    style={styles.modalInput}
                  />

                  <Text style={styles.inputLabel}>Instructions / Special Requests</Text>
                  <TextInput
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Provide gate pass info, pets on premises, specific hours..."
                    placeholderTextColor="#94A3B8"
                    multiline
                    numberOfLines={3}
                    style={[styles.modalInput, { height: 75, textAlignVertical: 'top' }]}
                  />

                  {/* Summary */}
                  <View style={styles.summaryBox}>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Total Due:</Text>
                      <Text style={styles.summaryVal}>${Number(service.price).toFixed(2)}</Text>
                    </View>
                  </View>

                  <Pressable
                    disabled={bookingLoading}
                    onPress={handleProceedToPayment}
                    style={styles.modalBtn}
                  >
                    {bookingLoading ? (
                      <ActivityIndicator color="#FFFFFF" />
                    ) : (
                      <Text style={styles.modalBtnText}>Proceed to Payment</Text>
                    )}
                  </Pressable>
                </ScrollView>
              )}

              {step === 'payment' && (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  contentContainerStyle={{ paddingBottom: 24 }}
                >
                  <View style={styles.stripeCardBox}>
                    <Ionicons name="shield-checkmark" size={22} color="#059669" />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.stripeMethodTitle}>Stripe Secure Checkout</Text>
                      <Text style={styles.stripeMethodSub}>Card payments are encrypted end-to-end</Text>
                    </View>
                  </View>

                  <Text style={styles.inputLabel}>Cardholder Name *</Text>
                  <TextInput
                    value={cardName}
                    onChangeText={setCardName}
                    placeholder="e.g. John Doe"
                    placeholderTextColor="#94A3B8"
                    autoCapitalize="words"
                    style={styles.modalInput}
                  />

                  <Text style={styles.inputLabel}>Card Number *</Text>
                  <View style={[styles.modalInput, styles.cardInputRow]}>
                    <Ionicons name="card-outline" size={18} color="#1E3A8A" style={{ marginRight: 8 }} />
                    <TextInput
                      value={cardNumber}
                      onChangeText={handleCardNumberChange}
                      placeholder="4242 4242 4242 4242"
                      placeholderTextColor="#94A3B8"
                      keyboardType="numeric"
                      maxLength={19}
                      style={styles.cardTextInput}
                    />
                  </View>

                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Expires *</Text>
                      <TextInput
                        value={cardExpiry}
                        onChangeText={handleExpiryChange}
                        placeholder="MM/YY"
                        placeholderTextColor="#94A3B8"
                        keyboardType="numeric"
                        maxLength={5}
                        style={styles.modalInput}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>CVC *</Text>
                      <TextInput
                        value={cardCvc}
                        onChangeText={handleCvcChange}
                        placeholder="123"
                        placeholderTextColor="#94A3B8"
                        keyboardType="numeric"
                        maxLength={4}
                        secureTextEntry
                        style={styles.modalInput}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={styles.inputLabel}>Postal Code</Text>
                      <TextInput
                        value={cardZip}
                        onChangeText={handleZipChange}
                        placeholder="78234"
                        placeholderTextColor="#94A3B8"
                        keyboardType="numeric"
                        maxLength={8}
                        style={styles.modalInput}
                      />
                    </View>
                  </View>

                  <View style={styles.testHintBox}>
                    <Ionicons name="information-circle-outline" size={16} color="#2563EB" />
                    <Text style={styles.testHintText}>
                      Stripe Test Mode: Use 4242 4242 4242 4242 with any future MM/YY &amp; CVC.
                    </Text>
                  </View>

                  <View style={styles.summaryBox}>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Subtotal:</Text>
                      <Text style={styles.summaryVal}>${Number(service.price).toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                      <Text style={styles.summaryLabel}>Platform Fee Deduction:</Text>
                      <Text style={styles.summaryVal}>
                        -${Number(bookingResult?.calculation?.platformFee || 0).toFixed(2)}
                      </Text>
                    </View>
                    <View style={[styles.summaryRow, { borderTopWidth: 1, borderTopColor: '#E2E8F0', paddingTop: 6 }]}>
                      <Text style={[styles.summaryLabel, { fontWeight: '700', color: '#0F172A' }]}>
                        Total Charged:
                      </Text>
                      <Text style={[styles.summaryVal, { fontSize: 16, color: '#1E3A8A' }]}>
                        ${Number(service.price).toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    disabled={confirmingLoading || isPaying}
                    onPress={handleConfirmStripePayment}
                    style={[styles.modalBtn, { backgroundColor: '#059669' }, (confirmingLoading || isPaying) && { opacity: 0.7 }]}
                  >
                    {confirmingLoading || isPaying ? (
                      <ActivityIndicator color="#FFFFFF" />
                    ) : (
                      <Text style={styles.modalBtnText}>
                        Pay ${Number(service.price).toFixed(2)} &amp; Confirm Booking
                      </Text>
                    )}
                  </Pressable>

                  <Pressable
                    onPress={() => setStep('details')}
                    style={styles.backStepBtn}
                  >
                    <Ionicons name="arrow-back" size={14} color="#64748B" />
                    <Text style={styles.backStepText}>Back to Schedule</Text>
                  </Pressable>
                </ScrollView>
              )}

              {step === 'confirmed' && (
                <View style={{ alignItems: 'center', paddingVertical: 20 }}>
                  <Ionicons name="checkmark-circle" size={60} color="#059669" />
                  <Text style={styles.successTitle}>Service Booked Successfully!</Text>
                  <Text style={styles.successSub}>
                    The provider has been notified. You can track this booking and message them anytime.
                  </Text>
                  <Pressable
                    onPress={() => setIsModalOpen(false)}
                    style={[styles.modalBtn, { marginTop: 20, width: '100%' }]}
                  >
                    <Text style={styles.modalBtnText}>Done</Text>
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
