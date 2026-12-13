import { Stack } from 'expo-router';
import { useState } from 'react';
import { Button, Image, Text, View } from 'react-native';

const faces = [
  require('../../assets/dice-1.png'),
  require('../../assets/dice-2.png'),
  require('../../assets/dice-3.png'),
  require('../../assets/dice-4.png'),
  require('../../assets/dice-5.png'),
  require('../../assets/dice-6.png'),
];

export default function DiceScreen() {
  const [face, setFace] = useState<number | null>(null);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#fff',
        padding: 24,
        gap: 16,
        justifyContent: 'center', 
        alignItems: 'center',     
      }}
    >
      <Stack.Screen options={{ title: 'Dice' }} />

      {face === null ? (
        <Text>Tap Roll dice to start.</Text>
      ) : (
        <>
          <Image
            source={faces[face]}
            style={{ width: 140, height: 140 }}
            resizeMode="contain"
          />
          <Text>You rolled a {face + 1}.</Text>
        </>
      )}

      <Button
        title="Roll dice"
        onPress={() => setFace(Math.floor(Math.random() * 6))}
      />
    </View>
  );
}