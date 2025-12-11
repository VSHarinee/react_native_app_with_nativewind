import { Link } from 'expo-router';
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import "../global.css";
export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-1 items-center justify-center bg-gray-900">
      {/* <StatusBar style="light" /> */}

      <Text className="text-white text-3xl font-bold mb-6">
        NativeWind Test 
      </Text>

      <Text className="text-gray-300 text-lg mb-4">
        Count: <Text className="text-pink-400">{count}</Text>
      </Text>

      <TouchableOpacity
        className="bg-pink-500 px-6 py-3 rounded-xl active:bg-pink-600"
        onPress={() => setCount(count + 1)}
      >
        <Text className="text-white text-lg font-semibold">
          Increment
        </Text>
      </TouchableOpacity>
      
 <TouchableOpacity
        className="bg-pink-500 px-6 py-3 rounded-xl active:bg-pink-500"
      >
      <Link href="/" className="text-white text-lg font-semibold">
        Go to About screen
      </Link></TouchableOpacity>
    </View>
  );
}
