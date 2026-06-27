import CustomInput from "@/components/CustomInput";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { AuthContext } from "@/services/auth";
import { router } from "expo-router";
import React, { useContext, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {login}= useContext(AuthContext);


  const handlelogin=async()=>{
    try {
      await login(email,password);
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
        Connexion
      </Text>
      <View style={{}} className="mt-20 my-5 justify-center items-center">
        <CustomInput
          value={email}
          icon={icons.mail}
          onChangeText={(text: string) => setEmail(text)}
          placeholder="Veuillez entrez votre email"
        />
      </View>
      <View style={{}} className="mt-7 my-5 justify-center items-center">
        <CustomInput
          value={password}
          icon={icons.password}
          onChangeText={(text: string) => setPassword(text)}
          placeholder="Veuillez entrez votre password"
        />
      </View>

      <TouchableOpacity 
            onPress={router.back}
             className=' mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center '>
              <Text className='text-white font-semibold text-base'>
                Se connecter
              </Text>
        </TouchableOpacity>
      <TouchableOpacity 
            onPress={()=>router.push("./register")}
             className='mt-20 mx-5 bg-[#374151] rounded-lg py-3.5 flex flex-row items-center justify-center '>
              <Text className='text-white font-semibold text-base'>
                Sign Up
              </Text>
        </TouchableOpacity>
    </View>
  );
};

export default login;
