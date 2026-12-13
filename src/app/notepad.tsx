import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { Stack, useFocusEffect } from 'expo-router'; 
import { useCallback, useState } from 'react'; 
import { Text, TextInput, View } from 'react-native'; 

export default function NotesScreen() { 

  const NOTE_KEY = 'starter-app:note'; 
  let pendingSave: Promise<void> = Promise.resolve(); 
  const [note, setNote] = useState(''); 
  const [ready, setReady] = useState(false); 
  const [status, setStatus] = useState('Loading note…'); 
 
  useFocusEffect( 
    useCallback(() => { 
      let active = true; 
      setReady(false); 
      setStatus('Loading note…'); 
 
      async function loadNote() { 
        try { 
          await pendingSave; 
          const saved = await AsyncStorage.getItem(NOTE_KEY); 
          if (!active) return; 
          setNote(saved ?? ''); 
          setReady(true); 
          setStatus('Changes save automatically.'); 
        } catch { 
          if (active) setStatus('Could not load the note. Go back and reopen this screen.'); 
        } 
      } 
 
      void loadNote(); 
      return () => { active = false; }; 
    }, []) 
  ); 
 
  function saveNote(text: string) { 
    setNote(text); 
    setStatus('Saving…'); 
 
    const write = pendingSave.then(() => AsyncStorage.setItem(NOTE_KEY, text)); 
    // Let later edits retry even if this write fails. 
    const queued = write.catch(() => {}); 
    pendingSave = queued; 
 
    void write.then( 
      () => { if (pendingSave === queued) setStatus('Saved on this device.'); }, 
      () => { if (pendingSave === queued) setStatus('Could not save. Edit the note to retry.'); } 
    ); 
  } 
 
  return ( 
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 24, gap: 12, justifyContent: 'center', alignItems: 'center' }}> 
      <Stack.Screen options={{ title: 'Notes' }} /> 
 
      <TextInput 
        multiline 
        editable={ready} 
        accessibilityLabel="Note" 
        placeholder="Write a note…" 
        placeholderTextColor="#666" 
        value={note} 
        onChangeText={saveNote} 
        textAlignVertical="top" 
        style={{ 
          minHeight: 180, 
          borderWidth: 1, 
          borderColor: '#777', 
          borderRadius: 8, 
          padding: 12, 
          color: '#111', 
          fontSize: 16, 
        }} 
      /> 
      <Text>{status}</Text> 
    </View> 
  ); 
} 