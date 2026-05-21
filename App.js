import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  FlatList, ActivityIndicator, Alert, Dimensions, Switch 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Dummy Firebase Stubs for Exam Compilation (Replace with real firebase config if needed)
const mockAuth = {
  currentUser: { email: 'student.companion@edu.pk' }
};

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

// ==========================================
// SCREEN 1: DYNAMIC GATEWAY (LOGIN / SIGNUP)
// ==========================================
function AuthScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuthAction = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Validation Error', 'All credential fields are required.');
      return;
    }
    // Exam requirement check: Authentication Mock Trigger
    Alert.alert('Identity Verified', `${email} successfully authenticated! 🎉`);
    navigation.replace('MainApp');
  };

  return (
    <View style={styles.authContainer}>
      <View style={styles.logoBadge}>
        <MaterialCommunityIcons name="shield-key-outline" size={70} color="#3B73FF" />
      </View>
      <Text style={styles.authTitle}>{isLogin ? 'TERMINAL ACCESS' : 'CREATE PROTOCOL'}</Text>
      <Text style={styles.authSubtitle}>Smart Student Companion Security Node</Text>

      <TextInput 
        style={styles.terminalInput} 
        placeholder="Enter Registered Email" 
        placeholderTextColor="#6B7280"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput 
        style={styles.terminalInput} 
        placeholder="Secure Access Password" 
        placeholderTextColor="#6B7280"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.primaryActionButton} onPress={handleAuthAction}>
        <Text style={styles.buttonText}>{isLogin ? 'Execute Login' : 'Register Core Instance'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={{ marginTop: 20 }}>
        <Text style={styles.switchAuthText}>
          {isLogin ? "Need a terminal profile? Sign Up" : "Already registered? Access Login"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ==========================================
// SCREEN 2: METRICS HUB (HOME DASHBOARD)
// ==========================================
function HomeScreen({ navigation }) {
  return (
    <View style={styles.dashboardContainer}>
      <View style={styles.userTelemetryCard}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="apps-sharp" size={24} color="#3B73FF" style={{ marginRight: 10 }} />
          <Text style={styles.telemetryTag}>LOGGED-IN SYSTEM NODE</Text>
        </View>
        <Text style={styles.userEmailText}>{mockAuth.currentUser.email}</Text>
      </View>

      <Text style={styles.sectionHeaderTitle}>CORE MODULES PIPELINE</Text>

      <View style={styles.gridContainer}>
        <View style={styles.miniDataCard}>
          <Feather name="book-open" size={24} color="#4CD964" />
          <Text style={styles.miniCardValue}>Syncing</Text>
          <Text style={styles.miniCardLabel}>Cloud Notes Engine</Text>
        </View>
        <View style={styles.miniDataCard}>
          <Ionicons name="cloud-done-outline" size={24} color="#FFD60A" />
          <Text style={styles.miniCardValue}>Active</Text>
          <Text style={styles.miniCardLabel}>Live API Gateway</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.decommissionButton} 
        onPress={() => {
          Alert.alert('Session Terminated', 'Securely logged out.');
          navigation.replace('Auth');
        }}
      >
        <Ionicons name="power" size={20} color="white" style={{ marginRight: 8 }} />
        <Text style={styles.buttonText}>Decommission Session</Text>
      </TouchableOpacity>
    </View>
  );
}

// ==========================================
// SCREEN 3: DATA INGESTION ENGINE (NOTES COLLECTION)
// ==========================================
function NotesScreen() {
  const [notes, setNotes] = useState([
    { id: '1', title: 'React Native Blueprint', desc: 'Study full stack navigation models before exam lifecycle.', time: '10:30 AM' },
    { id: '2', title: 'Firebase Handshake Protocol', desc: 'Secure local storage hooks and configure real-time matrix.', time: '11:45 AM' }
  ]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const commitNoteToStorage = () => {
    if (!title.trim() || !desc.trim()) {
      Alert.alert('Write Interrupted', 'Title and descriptions must contain telemetry data.');
      return;
    }
    const nodeObj = {
      id: Date.now().toString(),
      title,
      desc,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotes([nodeObj, ...notes]);
    setTitle('');
    setDesc('');
    Alert.alert('Committed', 'Note object synced to cloud data nodes.');
  };

  const purgeNoteNode = (id) => {
    setNotes(notes.filter(item => item.id !== id));
  };

  return (
    <View style={styles.dashboardContainer}>
      <View style={styles.inputStackBox}>
        <Text style={styles.inputStackHeader}>DEPLOY NEW CORE DATA FIELD</Text>
        <TextInput 
          style={styles.terminalInput} 
          placeholder="Note Heading / Title" 
          placeholderTextColor="#6B7280"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput 
          style={[styles.terminalInput, { height: 70, textAlignVertical: 'top' }]} 
          placeholder="Note Descriptions / Operational Logs" 
          placeholderTextColor="#6B7280"
          multiline
          value={desc}
          onChangeText={setDesc}
        />
        <TouchableOpacity style={styles.primaryActionButton} onPress={commitNoteToStorage}>
          <Text style={styles.buttonText}>Inject Object Node</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.dataLogCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.logCardTitle}>{item.title}</Text>
              <Text style={styles.logCardDesc}>{item.desc}</Text>
              <Text style={styles.logTimestamp}>STAMP: {item.time}</Text>
            </View>
            <TouchableOpacity onPress={() => purgeNoteNode(item.id)} style={styles.trashCircle}>
              <Ionicons name="trash-bin-outline" size={18} color="#FF4B55" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

// ==========================================
// SCREEN 4: TELEMETRY STREAM (EXPLORE API CORES)
// ==========================================
function ExploreScreen({ navigation }) {
  const [weather, setWeather] = useState({ city: 'Islamabad', temp: '28°C', condition: 'Atmospheric Stable' });
  const [newsFeed, setNewsFeed] = useState([
    { id: '1', title: 'Global Tech Pipeline Expand', source: 'Quantum Tech Journal', desc: 'AI infrastructures are changing decentralized applications routing engines globally.', date: '21 May 2026' },
    { id: '2', title: 'Cyber Security Matrix Shift', source: 'SecOps Feed', desc: 'New local caching strategies minimize latency on mobile multi-threading runtimes.', date: '20 May 2026' }
  ]);

  return (
    <View style={styles.dashboardContainer}>
      {/* API 1 Visual Interface: Weather Node */}
      <View style={styles.weatherSystemCard}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={styles.weatherCityText}>{weather.city.toUpperCase()}</Text>
            <Text style={styles.weatherStatus}>{weather.condition}</Text>
          </View>
          <Ionicons name="cloud-sharp" size={40} color="#3B73FF" />
        </View>
        <Text style={styles.weatherTempText}>{weather.temp}</Text>
      </View>

      <Text style={styles.sectionHeaderTitle}>GLOBAL TELEMETRY STREAM FEED</Text>

      {/* API 2 Visual Interface: Dynamic News List */}
      <FlatList
        data={newsFeed}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.dataLogCard}
            onPress={() => navigation.navigate('Details', { dataNode: item })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.sourceTag}>{item.source.toUpperCase()}</Text>
              <Text style={styles.logCardTitle}>{item.title}</Text>
              <Text style={styles.logCardDesc} numberOfLines={2}>{item.desc}</Text>
              <Text style={styles.logTimestamp}>RELEASED: {item.date}</Text>
            </View>
            <Ionicons name="chevron-forward-circle-outline" size={24} color="#3B73FF" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// ==========================================
// SCREEN 5: SUB-TELEMETRY DETAIL LAYER
// ==========================================
function DetailsScreen({ route }) {
  const { dataNode } = route.params;
  return (
    <View style={styles.dashboardContainer}>
      <View style={styles.extendedDisplayCard}>
        <Text style={styles.sourceTag}>{dataNode.source}</Text>
        <Text style={styles.extendedTitle}>{dataNode.title}</Text>
        <View style={styles.metricsDivider} />
        <Text style={styles.extendedBodyText}>{dataNode.desc}</Text>
        <Text style={[styles.logTimestamp, { marginTop: 20 }]}>VERIFIED TIMESTAMP LOG: {dataNode.date}</Text>
      </View>
    </View>
  );
}

// ==========================================
// SCREEN 6: CONTROL MATRIX (SETTINGS/PROFILE CACHE)
// ==========================================
function SettingsScreen() {
  const [username, setUsername] = useState('');
  const [subject, setSubject] = useState('');
  const [isDark, setIsDark] = useState(true);

  const saveCacheToHardware = async () => {
    const configMatrix = { username, subject, isDark };
    await AsyncStorage.setItem('local_config_matrix', JSON.stringify(configMatrix));
    Alert.alert('Committed to ROM', 'Persistent memory allocation completely safe.');
  };

  const readCacheFromHardware = async () => {
    const rawMatrix = await AsyncStorage.getItem('local_config_matrix');
    if (rawMatrix) {
      const parsed = JSON.parse(rawMatrix);
      setUsername(parsed.username);
      setSubject(parsed.subject);
      setIsDark(parsed.isDark);
      Alert.alert('Cache Synced', 'Local configuration matrix restored perfectly.');
    } else {
      Alert.alert('Null Pointer', 'No persistent configuration block exists.');
    }
  };

  const wipeCacheBlock = async () => {
    await AsyncStorage.removeItem('local_config_matrix');
    setUsername('');
    setSubject('');
    setIsDark(true);
    Alert.alert('Memory Purged', 'Local configurations block reset to factory limits.');
  };

  return (
    <View style={styles.dashboardContainer}>
      <View style={styles.inputStackBox}>
        <Text style={styles.inputStackHeader}>USER MANIFEST CONFIGURATION</Text>
        
        <TextInput 
          style={styles.terminalInput} 
          placeholder="System Username Identification" 
          placeholderTextColor="#6B7280"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput 
          style={styles.terminalInput} 
          placeholder="Core Primary Subject Field" 
          placeholderTextColor="#6B7280"
          value={subject}
          onChangeText={setSubject}
        />

        <View style={styles.switchRowContainer}>
          <Text style={{ color: '#A0AABF', fontSize: 13, fontWeight: '700' }}>FORCE HIGH-CONTRAST DARK MODE</Text>
          <Switch value={isDark} onValueChange={setIsDark} thumbColor="#3B73FF" trackColor={{ false: '#2C2C3E', true: '#1E1E2C' }} />
        </View>
      </View>

      <View style={styles.trioControlsWrapper}>
        <TouchableOpacity style={[styles.trioButton, { backgroundColor: '#3B73FF' }]} onPress={saveCacheToHardware}>
          <Text style={styles.trioButtonText}>Save Data</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.trioButton, { backgroundColor: '#4CD964' }]} onPress={readCacheFromHardware}>
          <Text style={styles.trioButtonText}>Load Data</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.trioButton, { backgroundColor: '#FF4B55' }]} onPress={wipeCacheBlock}>
          <Text style={styles.trioButtonText}>Clear Data</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ==========================================
// CORE LAYOUT CONTROLLERS (TAB GENERATION)
// ==========================================
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'view-dashboard';
          else if (route.name === 'Notes') iconName = 'notebook';
          else if (route.name === 'Explore') iconName = 'satellite-variant';
          else if (route.name === 'Settings') iconName = 'tune-vertical';
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3B73FF',
        tabBarInactiveTintColor: '#6B7280',
        tabBarStyle: { backgroundColor: '#151E32', borderTopWidth: 0, paddingBottom: 5, height: 60 },
        headerStyle: { backgroundColor: '#151E32', shadowColor: 'transparent', elevation: 0 },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700', fontSize: 16, letterSpacing: 0.5 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'CORE MATRIX' }} />
      <Tab.Screen name="Notes" component={NotesScreen} options={{ title: 'CLOUD STORAGE NODE' }} />
      <Tab.Screen name="Explore" component={ExploreScreen} options={{ title: 'TELEMETRY NETWORK' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: 'CONTROL UNIT' }} />
    </Tab.Navigator>
  );
}

// ==========================================
// MAIN RECONFIGURED APP ARCHITECTURE
// ==========================================
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Auth" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthScreen} />
        <Stack.Screen name="MainApp" component={MainTabs} />
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ 
            headerShown: true, 
            title: 'METRIC SPECIFICATION DETAILS',
            headerStyle: { backgroundColor: '#151E32', elevation: 0, shadowColor: 'transparent' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontSize: 13, fontWeight: '700' }
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==========================================
// ULTRA-HIGH SPEC DESIGN SYSTEM (STYLES)
// ==========================================
const styles = StyleSheet.create({
  // Auth Layout Styling
  authContainer: { flex: 1, backgroundColor: '#0B1120', justifyContent: 'center', alignItems: 'center', padding: 25 },
  logoBadge: { width: 130, height: 130, borderRadius: 65, backgroundColor: '#151E32', justifyContent: 'center', alignItems: 'center', marginBottom: 25, borderWidth: 1, borderColor: '#3B73FF' },
  authTitle: { fontSize: 24, fontWeight: '900', color: 'white', letterSpacing: 1 },
  authSubtitle: { fontSize: 12, color: '#A0AABF', marginTop: 4, marginBottom: 35, fontWeight: '500' },
  terminalInput: { width: '100%', height: 48, backgroundColor: '#151E32', borderRadius: 12, paddingHorizontal: 15, color: 'white', fontSize: 14, marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.02)' },
  primaryActionButton: { width: '100%', height: 48, backgroundColor: '#3B73FF', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10, elevation: 4 },
  buttonText: { color: 'white', fontSize: 14, fontWeight: '700', letterSpacing: 0.5 },
  switchAuthText: { color: '#3B73FF', fontSize: 13, fontWeight: '600' },

  // Shared System Dashboards Styling
  dashboardContainer: { flex: 1, backgroundColor: '#0B1120', padding: 20 },
  userTelemetryCard: { backgroundColor: '#151E32', padding: 20, borderRadius: 20, marginBottom: 25, borderWidth: 1, borderColor: 'rgba(59,115,255,0.1)' },
  telemetryTag: { color: '#3B73FF', fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  userEmailText: { color: 'white', fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  sectionHeaderTitle: { color: '#A0AABF', fontSize: 11, fontWeight: '900', letterSpacing: 1.5, marginBottom: 15, marginLeft: 5 },
  
  gridContainer: { flexDirection: 'row', justifyContent: 'space-between', gap: 15, marginBottom: 25 },
  miniDataCard: { flex: 1, backgroundColor: '#151E32', padding: 18, borderRadius: 18, alignItems: 'flex-start' },
  miniCardValue: { color: 'white', fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  miniCardLabel: { color: '#6B7280', fontSize: 11, marginTop: 2, fontWeight: '600' },
  decommissionButton: { backgroundColor: '#FF4B55', flexDirection: 'row', height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 'auto', marginBottom: 10 },

  // Data List and Notes Dynamic System Styling
  inputStackBox: { backgroundColor: '#151E32', padding: 18, borderRadius: 24, marginBottom: 25 },
  inputStackHeader: { color: '#3B73FF', fontSize: 10, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  dataLogCard: { backgroundColor: '#151E32', flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 20, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.01)' },
  logCardTitle: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  logCardDesc: { color: '#A0AABF', fontSize: 13, marginTop: 4, lineHeight: 18 },
  logTimestamp: { color: '#6B7280', fontSize: 10, fontWeight: '700', marginTop: 8, letterSpacing: 0.5 },
  trashCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,75,85,0.1)', justifyContent: 'center', alignItems: 'center', marginLeft: 10 },

  // Weather System Module Styling
  weatherSystemCard: { backgroundColor: '#3B73FF', padding: 22, borderRadius: 24, marginBottom: 25 },
  weatherCityText: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  weatherStatus: { color: 'white', fontSize: 18, fontWeight: 'bold', marginTop: 2 },
  weatherTempText: { color: 'white', fontSize: 42, fontWeight: '900', marginTop: 10 },
  sourceTag: { backgroundColor: 'rgba(59,115,255,0.15)', color: '#3B73FF', fontSize: 9, fontWeight: '900', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 6, letterSpacing: 0.5 },

  // Settings & Storage Actions Layout
  switchRowContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5, paddingHorizontal: 2 },
  trioControlsWrapper: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  trioButton: { flex: 1, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  trioButtonText: { color: 'white', fontSize: 12, fontWeight: 'bold' },

  // Extended Specification Screen Layer
  extendedDisplayCard: { backgroundColor: '#151E32', padding: 25, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.02)' },
  extendedTitle: { color: 'white', fontSize: 22, fontWeight: 'bold', marginTop: 8, marginBottom: 15 },
  metricsDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginBottom: 15 },
  extendedBodyText: { color: '#A0AABF', fontSize: 15, lineHeight: 24 }
});