// src/features/military/ai/screens/AIScreen.tsx

import React, {
  useMemo,
  useRef,
} from 'react';

import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  useRouter,
} from 'expo-router';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  ScreenWrapper,
} from '@/shared/components/layout/ScreenWrapper';

import {
  useAuth,
} from '@/shared/context/AuthContext';

import {
  useAIChat,
} from '../hooks/useAIChat';

import {
  ChatBubble,
} from '../components/ChatBubble';

import {
  AITypingIndicator,
} from '../components/AITypingIndicator';

import {
  AIInput,
} from '../components/AIInput';

import type {
  ChatMessage,
} from '../types/ai.types';

/*
|--------------------------------------------------------------------------
| Suggested AI prompt chips
|--------------------------------------------------------------------------
*/

const QUICK_PROMPTS = [
  {
    id: 'housing',
    label: 'Find Housing',
    prompt:
      'What are the best neighborhoods near my next duty station?',
  },
  {
    id: 'schools',
    label: 'Nearest Schools',
    prompt:
      'What are the best areas near good schools around my base?',
  },
  {
    id: 'cities',
    label: 'Compare Cities',
    prompt:
      'Help me compare the best areas near my next duty station.',
  },
  {
    id: 'checklist',
    label: 'Moving Checklist',
    prompt:
      'Help me create a PCS checklist.',
  },
  {
    id: 'utilities',
    label: 'Utilities',
    prompt:
      'Help me plan transferring utilities for my PCS move.',
  },
  {
    id: 'benefits',
    label: 'Military Benefits',
    prompt:
      'What military allowance and benefits should I know about?',
  },
  {
    id: 'bah',
    label: 'BAH',
    prompt:
      'What is my BAH rate?',
  },
  {
    id: 'storage',
    label: 'Nearby Storage',
    prompt:
      'What are the best storage options near my base?',
  },
  {
    id: 'emergency',
    label: 'Emergency Contacts',
    prompt:
      'What emergency contacts should I have for my PCS move?',
  },
  {
    id: 'jobs',
    label: 'Spouse Jobs',
    prompt:
      'Find jobs for military spouses near my duty station.',
  },
];

/*
|--------------------------------------------------------------------------
| Quick navigation cards
|--------------------------------------------------------------------------
*/

const QUICK_ACTIONS = [
  {
    id: 'pcs',
    emoji: '📋',
    title: 'Generate PCS Checklist',
    route: '/(military)/pcs',
  },
  {
    id: 'homes',
    emoji: '🏠',
    title: 'Find Verified Homes',
    route: '/(military)/properties',
  },
  {
    id: 'bah',
    emoji: '💰',
    title: 'Calculate BAH',
    route: '/(military)/bah',
  },
  {
    id: 'utilities',
    emoji: '⚡',
    title: 'Find Utilities',
    route: '/(military)/utilities',
  },
  {
    id: 'hospitals',
    emoji: '🏥',
    title: 'Nearby Hospitals',
    route: '/(military)/resources',
  },
  {
    id: 'schools',
    emoji: '🏫',
    title: 'School Information',
    route: '/(military)/resources',
  },
];

/*
|--------------------------------------------------------------------------
| Initial AI welcome message
|--------------------------------------------------------------------------
*/

function WelcomeMessage({
  firstName,
  timestamp,
}: {
  firstName: string;
  timestamp: string;
}) {
  return (
    <View style={styles.welcomeMessageRow}>
      <LinearGradient
        colors={[
          '#163B73',
          '#275DAD',
        ]}
        start={{
          x: 0,
          y: 0,
        }}
        end={{
          x: 1,
          y: 1,
        }}
        style={styles.smallAIAvatar}
      >
        <Text style={styles.smallAIEmoji}>
          🤖
        </Text>
      </LinearGradient>

      <View style={styles.welcomeBubbleColumn}>
        <View style={styles.welcomeBubble}>
          <Text style={styles.welcomeBubbleText}>
            Hello {firstName}! 👋 I&apos;m HouseOps AI,
            your personal military relocation assistant.
            I can help with housing, BAH, schools,
            utilities, PCS planning and more.
          </Text>
        </View>

        <Text style={styles.welcomeTimestamp}>
          {timestamp}
        </Text>
      </View>
    </View>
  );
}

/*
|--------------------------------------------------------------------------
| Main Screen
|--------------------------------------------------------------------------
*/

export default function AIScreen() {
  const router = useRouter();

  const {
    user,
  } = useAuth();

  const flatListRef =
    useRef<FlatList<ChatMessage>>(null);

  const {
    messages,
    inputText,
    isTyping,
    isEmpty,
    setInputText,
    handleSend,
    handleSuggestedPrompt,
  } = useAIChat();

  /*
  |--------------------------------------------------------------------------
  | User greeting
  |--------------------------------------------------------------------------
  */

  const firstName =
    user?.name
      ?.trim()
      .split(/\s+/)[0] ||
    'there';

  const welcomeTimestamp =
    useMemo(
      () =>
        new Date().toLocaleTimeString(
          [],
          {
            hour: 'numeric',
            minute: '2-digit',
          }
        ),
      []
    );

  /*
  |--------------------------------------------------------------------------
  | Chat rendering
  |--------------------------------------------------------------------------
  */

  const renderItem = ({
    item,
  }: {
    item: ChatMessage;
  }) => (
    <ChatBubble message={item} />
  );

  const renderFooter = () => {
    if (!isTyping) {
      return null;
    }

    return (
      <AITypingIndicator />
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Quick Action Navigation
  |--------------------------------------------------------------------------
  */

  const handleQuickAction = (
    route: string,
    id: string
  ) => {
    if (id === 'hospitals') {
      router.push({
        pathname:
          '/(military)/resources',
        params: {
          category: 'hospitals',
        },
      } as any);

      return;
    }

    if (id === 'schools') {
      router.push({
        pathname:
          '/(military)/resources',
        params: {
          category: 'schools',
        },
      } as any);

      return;
    }

    router.push(route as any);
  };

  /*
  |--------------------------------------------------------------------------
  | Empty / Welcome screen
  |--------------------------------------------------------------------------
  */

  const renderWelcomeScreen = () => (
    <ScrollView
      style={styles.welcomeScroll}
      contentContainerStyle={
        styles.welcomeScrollContent
      }
      showsVerticalScrollIndicator={
        false
      }
      keyboardShouldPersistTaps="handled"
    >
      {/* Greeting Glass Card */}
      <View style={styles.greetingCard}>
        <LinearGradient
          colors={[
            '#163B73',
            '#275DAD',
          ]}
          start={{
            x: 0,
            y: 0,
          }}
          end={{
            x: 1,
            y: 1,
          }}
          style={styles.largeAIAvatar}
        >
          <Ionicons
            name="sparkles"
            size={30}
            color="#FFFFFF"
          />
        </LinearGradient>

        <View style={styles.greetingCopy}>
          <Text style={styles.greetingTitle}>
            Hello {firstName} 👋
          </Text>

          <Text style={styles.greetingSubtitle}>
            How can I help with your relocation today?
          </Text>
        </View>
      </View>

      {/* Suggested Prompt Pills */}
      <View style={styles.promptSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          contentContainerStyle={
            styles.promptRow
          }
          keyboardShouldPersistTaps="handled"
        >
          {QUICK_PROMPTS.map(
            (prompt) => (
              <Pressable
                key={prompt.id}
                onPress={() =>
                  handleSuggestedPrompt(
                    prompt.prompt
                  )
                }
                style={({ pressed }) => [
                  styles.promptChip,

                  pressed &&
                    styles.pressed,
                ]}
              >
                <Text
                  style={
                    styles.promptChipText
                  }
                >
                  {prompt.label}
                </Text>
              </Pressable>
            )
          )}
        </ScrollView>
      </View>

      {/* Quick Action Grid */}
      <View style={styles.quickActionGrid}>
        {QUICK_ACTIONS.map(
          (action) => (
            <Pressable
              key={action.id}
              onPress={() =>
                handleQuickAction(
                  action.route,
                  action.id
                )
              }
              style={({ pressed }) => [
                styles.quickActionCard,

                pressed &&
                  styles.pressed,
              ]}
            >
              <Text
                style={
                  styles.quickActionEmoji
                }
              >
                {action.emoji}
              </Text>

              <Text
                style={
                  styles.quickActionTitle
                }
              >
                {action.title}
              </Text>
            </Pressable>
          )
        )}
      </View>

      {/* Initial AI Message */}
      <View style={styles.welcomeMessageSection}>
        <WelcomeMessage
          firstName={firstName}
          timestamp={welcomeTimestamp}
        />
      </View>
    </ScrollView>
  );

  /*
  |--------------------------------------------------------------------------
  | Chat screen
  |--------------------------------------------------------------------------
  */

  const renderChatScreen = () => (
    <FlatList
      ref={flatListRef}

      data={messages}

      keyExtractor={(item) =>
        item.id
      }

      renderItem={renderItem}

      ListHeaderComponent={
        <WelcomeMessage
          firstName={firstName}
          timestamp={welcomeTimestamp}
        />
      }

      ListFooterComponent={
        renderFooter
      }

      contentContainerStyle={
        styles.messagesContent
      }

      showsVerticalScrollIndicator={
        false
      }

      keyboardShouldPersistTaps="handled"

      /*
       * IMPORTANT:
       *
       * Do NOT use inverted here.
       * useAIChat already stores messages:
       *
       * oldest → newest.
       */
      onContentSizeChange={() => {
        requestAnimationFrame(() => {
          flatListRef.current?.scrollToEnd({
            animated: true,
          });
        });
      }}
    />
  );

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      keyboardAware
    >
      <LinearGradient
        colors={[
          '#FAFBFC',
          '#EEF4FF',
          '#F5F7FA',
        ]}
        locations={[
          0.0849,
          0.5415,
          0.9151,
        ]}
        start={{
          x: 0.15,
          y: 0,
        }}
        end={{
          x: 0.85,
          y: 1,
        }}
        style={styles.container}
      >
        {/* =========================================================
            HEADER
        ========================================================= */}

        <View style={styles.header}>
          <Pressable
            onPress={() =>
              router.back()
            }
            hitSlop={8}
            style={({ pressed }) => [
              styles.backButton,

              pressed &&
                styles.pressed,
            ]}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#163B73"
            />
          </Pressable>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              HouseOps AI
            </Text>

            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />

              <Text style={styles.onlineText}>
                Online
              </Text>
            </View>
          </View>

          {/* Keeps title perfectly centered */}
          <View style={styles.headerSpacer} />
        </View>

        {/* =========================================================
            BODY
        ========================================================= */}

        <View style={styles.body}>
          {isEmpty && !isTyping
            ? renderWelcomeScreen()
            : renderChatScreen()}
        </View>

        {/* =========================================================
            INPUT
        ========================================================= */}

        <AIInput
          value={inputText}
          onChangeText={setInputText}
          onSend={handleSend}
        />
      </LinearGradient>
    </ScreenWrapper>
  );
}

/*
|--------------------------------------------------------------------------
| Styles
|--------------------------------------------------------------------------
*/

const styles =
  StyleSheet.create({
    container: {
      flex: 1,

      /*
       * Your Military tab bar is
       * absolute and occupies 96px.
       */
      paddingBottom: 96,
    },

    /*
    |--------------------------------------------------------------------------
    | Header
    |--------------------------------------------------------------------------
    */

    header: {
      minHeight: 111,

      paddingTop: 56,
      paddingHorizontal: 20,
      paddingBottom: 12,

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    backButton: {
      width: 40,
      height: 40,

      borderRadius: 16,

      backgroundColor:
        'rgba(255,255,255,0.8)',

      borderWidth: 1.17,
      borderColor:
        'rgba(255,255,255,0.9)',

      justifyContent: 'center',
      alignItems: 'center',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 2,
      },

      shadowOpacity: 0.06,
      shadowRadius: 8,

      elevation: 2,
    },

    headerCenter: {
      alignItems: 'center',
      justifyContent: 'center',
    },

    headerTitle: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 17,
      lineHeight: 26,

      color: '#0D1B2E',
    },

    onlineRow: {
      minHeight: 17,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 6,
    },

    onlineDot: {
      width: 8,
      height: 8,

      borderRadius: 4,

      backgroundColor:
        '#05DF72',
    },

    onlineText: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 11,
      lineHeight: 16,

      color: '#00C950',
    },

    headerSpacer: {
      width: 40,
      height: 40,
    },

    /*
    |--------------------------------------------------------------------------
    | Body
    |--------------------------------------------------------------------------
    */

    body: {
      flex: 1,
    },

    welcomeScroll: {
      flex: 1,
    },

    welcomeScrollContent: {
      paddingHorizontal: 20,

      paddingBottom: 20,
    },

    /*
    |--------------------------------------------------------------------------
    | Greeting card
    |--------------------------------------------------------------------------
    */

    greetingCard: {
      width: '100%',

      minHeight: 107,

      padding: 20,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 16,

      borderRadius: 28,

      backgroundColor:
        'rgba(255,255,255,0.70)',

      borderWidth: 1.17,

      borderColor:
        'rgba(255,255,255,0.80)',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 8,
      },

      shadowOpacity: 0.08,
      shadowRadius: 32,

      elevation: 4,
    },

    largeAIAvatar: {
      width: 64,
      height: 64,

      borderRadius: 24,

      justifyContent: 'center',
      alignItems: 'center',
    },

    greetingCopy: {
      flex: 1,

      minHeight: 65,

      justifyContent: 'center',
    },

    greetingTitle: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 18,
      lineHeight: 27,

      color: '#0D1B2E',
    },

    greetingSubtitle: {
      marginTop: 2,

      fontFamily:
        'Inter_400Regular',

      fontSize: 13,
      lineHeight: 18,

      color: '#6A7282',
    },

    /*
    |--------------------------------------------------------------------------
    | Suggested chips
    |--------------------------------------------------------------------------
    */

    promptSection: {
      marginHorizontal: -20,

      paddingTop: 20,
    },

    promptRow: {
      paddingHorizontal: 20,

      paddingBottom: 4,

      gap: 8,
    },

    promptChip: {
      height: 36,

      paddingHorizontal: 16,

      borderRadius: 999,

      backgroundColor:
        'rgba(22,59,115,0.08)',

      borderWidth: 1.17,

      borderColor:
        'rgba(22,59,115,0.15)',

      justifyContent: 'center',
      alignItems: 'center',
    },

    promptChipText: {
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 12,
      lineHeight: 18,

      textAlign: 'center',

      color: '#163B73',
    },

    /*
    |--------------------------------------------------------------------------
    | Quick action cards
    |--------------------------------------------------------------------------
    */

    quickActionGrid: {
      marginTop: 20,

      flexDirection: 'row',
      flexWrap: 'wrap',

      justifyContent:
        'space-between',

      rowGap: 12,
    },

    quickActionCard: {
      width: '48.3%',

      minHeight: 64,

      padding: 16,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 12,

      borderRadius: 20,

      backgroundColor:
        'rgba(255,255,255,0.70)',

      borderWidth: 1.17,

      borderColor:
        'rgba(255,255,255,0.80)',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 8,
      },

      shadowOpacity: 0.08,
      shadowRadius: 32,

      elevation: 3,
    },

    quickActionEmoji: {
      width: 20,

      fontSize: 20,
      lineHeight: 28,
    },

    quickActionTitle: {
      flex: 1,

      fontFamily:
        'Inter_600SemiBold',

      fontSize: 12,
      lineHeight: 15,

      color: '#0D1B2E',
    },

    /*
    |--------------------------------------------------------------------------
    | Welcome AI Bubble
    |--------------------------------------------------------------------------
    */

    welcomeMessageSection: {
      paddingTop: 20,
      paddingBottom: 16,
    },

    welcomeMessageRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',

      gap: 8,

      marginBottom: 12,
    },

    smallAIAvatar: {
      width: 32,
      height: 32,

      borderRadius: 16,

      alignItems: 'center',
      justifyContent: 'center',
    },

    smallAIEmoji: {
      fontSize: 14,
      lineHeight: 20,
    },

    welcomeBubbleColumn: {
      flex: 1,

      maxWidth: 275,
    },

    welcomeBubble: {
      paddingVertical: 12,
      paddingHorizontal: 16,

      borderRadius: 20,

      borderBottomLeftRadius: 6,

      backgroundColor:
        'rgba(255,255,255,0.85)',

      borderWidth: 1.17,

      borderColor:
        'rgba(255,255,255,0.90)',

      shadowColor: '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.08,
      shadowRadius: 16,

      elevation: 2,
    },

    welcomeBubbleText: {
      fontFamily:
        'Inter_400Regular',

      fontSize: 13,
      lineHeight: 21,

      color: '#0D1B2E',
    },

    welcomeTimestamp: {
      marginTop: 4,

      fontFamily:
        'Inter_400Regular',

      fontSize: 10,
      lineHeight: 15,

      color: '#99A1AF',
    },

    /*
    |--------------------------------------------------------------------------
    | Active chat
    |--------------------------------------------------------------------------
    */

    messagesContent: {
      flexGrow: 1,

      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 12,
    },

    pressed: {
      opacity: 0.72,
    },
  });