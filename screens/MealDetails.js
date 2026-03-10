import { View, Image, Text } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';

export default function MealsDetails(){
return <>
<View className="flex flex-col p-1">
    <View className="flex flex-row gap-4 items-center p-4">
        <View className="bg-[#ECF0F4] flex justify-center items-center rounded-full w-10 h-10" >
        <Ionicons name="chevron-back" size={24} color="black" />
        </View>
        <Text className="font-bold text-xl">Details</Text>
    </View>
<Image source={require('../assets/images/food.jpg')} style={{width:'full', height:200, borderRadius:24, margin:16}}/>
<View className="p-4 border border-[#E9E9E9] rounded-2xl">
    <Text>Uttora Coffe House</Text>
</View>
</View>
</>
}