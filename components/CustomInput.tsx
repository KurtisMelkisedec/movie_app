import { View, Text, TextInput,Image } from 'react-native'
import React from 'react'


interface Props{
    placeholder:string,
    value:string
    onChangeText?:(text:string)=>void
    icon:any
}

const CustomInput = ({ placeholder, value, onChangeText,icon }:Props) => {
  return (
    <View style={{ width: '90%' }} className="flex-row items-center bg-dark-200 rounded-full  px-5 py-4">
        <Image
                source={icon}
                className="size-5"
                resizeMode="contain"
                tintColor="ab8bff"
        />
      <TextInput
        placeholder={placeholder}
        value={value}
        autoFocus={true}
        placeholderTextColor="#fff"
        className=" ml-2 text-accent"
        onChangeText={onChangeText}
      />
    </View>
  );
};
export default CustomInput