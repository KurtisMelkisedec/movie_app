import { View, Text,Image, TouchableOpacity } from 'react-native'
import React, { useContext, useState } from 'react'
import { images } from '@/constants/images'
import { icons } from '@/constants/icons'
import CustomInput from '@/components/CustomInput'
import { router } from 'expo-router'
import { AuthContext } from '@/services/auth'

const register = () => {
    const {register} = useContext(AuthContext);

      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const [fullName, setFullName] = useState("");

      const handleRegister=async()=>{
        try {
            await register(email,password,fullName);
        } catch (error) {
            console.log(error);
            throw error;
        }
      }
  return (
   <View className="flex flex-col flex-1 w-full bg-primary">
      <Image source={images.bg} className="z-0 absolute w-full" />
      <View
        style={{
          marginTop: 70,
        }}
        className=" w-full justify-center items-center"
      >
        <Image source={icons.logo} className="my-80 " />
      </View>
      <Text
      style={{
        fontSize:32,
        marginTop:70
      }}
       className=" text-white font-bold text-center">
        Sign Up
      </Text>
      <View style={{}} className="mt-20 my-5 justify-center items-center">
        <CustomInput
          value={fullName}
          icon={icons.person}
          onChangeText={(text: string) => setFullName(text)}
          placeholder="Enter your password"
        />
      </View>
      <View style={{}} className="mt-7 my-5 justify-center items-center">
        <CustomInput
          value={email}
          icon={icons.mail}
          onChangeText={(text: string) => setEmail(text)}
          placeholder="Enter your email"
        />
      </View>
      <View style={{
       
      }} className=" mt-7 my-5 justify-center items-center">
        <CustomInput
          value={password}
          icon={icons.password}
          onChangeText={(text: string) => setPassword(text)}
          placeholder="Enter your password"
        />
      </View>
      

      <TouchableOpacity 
            onPress={handleRegister}
             className='mt-7 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center '>
              <Text className='text-white font-semibold text-base'>
                Sign Up
              </Text>
        </TouchableOpacity>
      <TouchableOpacity 
            onPress={()=>router.push("./login")}
             className='mt-10 mx-5 bg-[#374151] rounded-lg py-3.5 flex flex-row items-center justify-center '>
              <Text className='text-white font-semibold text-base'>
                Sign In
              </Text>
        </TouchableOpacity>
    </View>
  )
}

export default register