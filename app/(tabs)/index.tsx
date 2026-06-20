import React, { useRef, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type CounterDisplayProps = {
  count: number;
  onAddPress: () => void;
  onMinusPress: () => void;
  onReset: () => void;
  onStartAdd: () => void;
  onStartMinus: () => void;
  onStopPress: () => void;
};

function CounterDisplay({
  count,
  onAddPress,
  onMinusPress,
  onReset,
  onStartAdd,
  onStartMinus,
  onStopPress,
}: CounterDisplayProps) {
  return (
    <View style={styles.childSection}>
      <View style={styles.childHeader}>
        <Text style={styles.childHeaderText}>Child Component</Text>
      </View>

      <View style={styles.childCard}>
        <View style={styles.innerDashedBorder}>
          <Text style={styles.propsText}>Receiving data from parent props</Text>
          <Text style={styles.arrow}>↓</Text>

          <View style={styles.circleCount}>
            <Text style={styles.bigCount}>{count}</Text>
          </View>

          <Text style={styles.arrow}>↑</Text>
          <Text style={styles.actionText}>Sending actions to parent props</Text>

          <Pressable
            style={[styles.actionButton, styles.addButton]}
            onPress={onAddPress}
            onLongPress={onStartAdd}
            onPressOut={onStopPress}
            delayLongPress={250}
          >
            <View style={styles.addCircle}>
              <Text style={styles.iconText}>+</Text>
            </View>
            <Text style={styles.buttonLabel}>Add Count</Text>
            <Text style={styles.buttonDecor}>❀</Text>
          </Pressable>

          <Pressable
            style={[styles.actionButton, styles.minusButton]}
            onPress={onMinusPress}
            onLongPress={onStartMinus}
            onPressOut={onStopPress}
            delayLongPress={250}
          >
            <View style={styles.minusCircle}>
              <Text style={styles.iconText}>−</Text>
            </View>
            <Text style={styles.buttonLabel}>Minus Count</Text>
            <Text style={styles.buttonDecor}>🌷</Text>
          </Pressable>

          <Pressable
            style={[styles.actionButton, styles.resetButton]}
            onPress={onReset}
          >
            <View style={styles.resetCircle}>
              <Text style={styles.iconText}>↻</Text>
            </View>
            <Text style={styles.buttonLabel}>Reset Count</Text>
            <Text style={styles.buttonDecor}>☁</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function ComponentsStatePropsScreen() {
  const [count, setCount] = useState<number>(100);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopContinuousPress = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const addCount = () => setCount(prev => prev + 1);

  const minusCount = () => setCount(prev => prev - 1);

  const startAddCount = () => {
    stopContinuousPress();
    intervalRef.current = setInterval(() => {
      setCount(prev => prev + 1);
    }, 120);
  };

  const startMinusCount = () => {
    stopContinuousPress();
    intervalRef.current = setInterval(() => {
      setCount(prev => prev - 1);
    }, 120);
  };

  const resetCount = () => {
    stopContinuousPress();
    setCount(100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.outerBorder}>
        <View style={styles.cornerTopLeft} />
        <View style={styles.cornerTopRight} />
        <View style={styles.cornerBottomLeft} />
        <View style={styles.cornerBottomRight} />

        <View style={styles.contentCenter}>
          <Text style={styles.sparkle}>✦  ✧  ✦</Text>
          <Text style={styles.title}>Parent Screen</Text>

          <View style={styles.subtitleRow}>
            <View style={styles.line} />
            <Text style={styles.subtitle}>State & Props Demo</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.parentCard}>
            <Text style={styles.parentTitle}>State Locker Parent</Text>

            <View style={styles.countPill}>
              <Text style={styles.countPillText}>Count: {count}</Text>
            </View>
          </View>

          <CounterDisplay
            count={count}
            onAddPress={addCount}
            onMinusPress={minusCount}
            onReset={resetCount}
            onStartAdd={startAddCount}
            onStartMinus={startMinusCount}
            onStopPress={stopContinuousPress}
          />

          <Text style={styles.bottomHeart}>♡</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFE6F1',
    padding: 10,
  },

  outerBorder: {
    flex: 1,
    backgroundColor: '#FFF9FC',
    borderRadius: 32,
    borderWidth: 4,
    borderColor: '#FF7FB2',
    padding: 14,
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#D94B82',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 8,
  },

  cornerTopLeft: {
    position: 'absolute',
    top: -35,
    left: -25,
    width: 130,
    height: 95,
    borderBottomRightRadius: 90,
    backgroundColor: '#FFC1D9',
  },

  cornerTopRight: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 125,
    height: 90,
    borderBottomLeftRadius: 90,
    backgroundColor: '#FFD0E2',
  },

  cornerBottomLeft: {
    position: 'absolute',
    bottom: -35,
    left: -30,
    width: 130,
    height: 95,
    borderTopRightRadius: 90,
    backgroundColor: '#FF9DC5',
  },

  cornerBottomRight: {
    position: 'absolute',
    bottom: -35,
    right: -30,
    width: 130,
    height: 95,
    borderTopLeftRadius: 90,
    backgroundColor: '#FFB3D3',
  },

  contentCenter: {
    justifyContent: 'center',
  },

  sparkle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#F75C99',
    marginBottom: 2,
  },

  title: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: '900',
    color: '#5C001F',
  },

  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 12,
  },

  line: {
    width: 45,
    height: 2,
    backgroundColor: '#FF7FB2',
    marginHorizontal: 8,
  },

  subtitle: {
    textAlign: 'center',
    fontSize: 13,
    color: '#6D5B64',
    fontWeight: '800',
  },

  parentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FF8DBA',
    padding: 12,
    marginBottom: 20,
    shadowColor: '#E95C94',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },

  parentTitle: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '900',
    color: '#22222C',
    marginBottom: 10,
  },

  countPill: {
    backgroundColor: '#FFD7E8',
    borderRadius: 26,
    paddingVertical: 10,
    marginHorizontal: 18,
  },

  countPillText: {
    textAlign: 'center',
    fontSize: 25,
    fontWeight: '900',
    color: '#650022',
  },

  childSection: {
    alignItems: 'center',
  },

  childHeader: {
    alignSelf: 'center',
    backgroundColor: '#F05291',
    paddingHorizontal: 22,
    paddingVertical: 9,
    borderRadius: 18,
    marginBottom: -16,
    zIndex: 2,
    elevation: 5,
  },

  childHeaderText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  childCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    borderWidth: 3,
    borderColor: '#FF98C2',
    padding: 12,
    paddingTop: 28,
    shadowColor: '#E95C94',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  innerDashedBorder: {
    borderWidth: 2,
    borderColor: '#FFBDD6',
    borderStyle: 'dashed',
    borderRadius: 22,
    padding: 10,
  },

  propsText: {
    textAlign: 'center',
    color: '#6F5D65',
    fontSize: 12,
    fontWeight: '700',
  },

  arrow: {
    textAlign: 'center',
    fontSize: 24,
    color: '#F45B99',
    fontWeight: '900',
    marginVertical: -2,
  },

  circleCount: {
    alignSelf: 'center',
    width: 105,
    height: 105,
    borderRadius: 53,
    borderWidth: 4,
    borderColor: '#F278A9',
    backgroundColor: '#FFF0F7',
    justifyContent: 'center',
    alignItems: 'center',
  },

  bigCount: {
    fontSize: 42,
    fontWeight: '900',
    color: '#6B0029',
  },

  actionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#5D4B55',
    fontWeight: '700',
    marginBottom: 8,
  },

  actionButton: {
    height: 52,
    borderRadius: 20,
    marginBottom: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#B24773',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 5,
    elevation: 4,
    overflow: 'hidden',
  },

  addButton: {
    backgroundColor: '#FFC3DC',
  },

  minusButton: {
    backgroundColor: '#FFB3AD',
  },

  resetButton: {
    backgroundColor: '#D9D0FF',
    marginBottom: 0,
  },

  addCircle: {
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: '#F8569A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#C82B71',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 4,
    elevation: 3,
  },

  minusCircle: {
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: '#FF625C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#C83934',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 4,
    elevation: 3,
  },

  resetCircle: {
    width: 39,
    height: 39,
    borderRadius: 20,
    backgroundColor: '#8170C9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#5544A3',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 4,
    elevation: 3,
  },

  iconText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
  },

  buttonLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '900',
    color: '#4A1026',
  },

  buttonDecor: {
    width: 45,
    textAlign: 'right',
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '900',
    opacity: 0.85,
  },

  bottomHeart: {
    textAlign: 'center',
    color: '#FF8DBA',
    fontSize: 28,
    marginTop: 5,
  },
});