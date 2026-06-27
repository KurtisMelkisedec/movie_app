import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://via.placeholder.com/600*400/1a1a1a/ffffff.png",
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />
        <View className="flex-1 mt-2">
          <Text numberOfLines={1} className="text-xs font-bold text-white">{title}</Text>
        </View>
        <View className="flex-1 flex-row  mt-2">
          <Image className="size-4" source={icons.star} />
          <Text className="text-xs ml-2 font-bold uppercase text-white">
            {Math.round(vote_average / 2)}
          </Text>
        </View>
        <View className="flex-1 flex-row  mt-2">
          <Text className="text-xs  font-bold uppercase text-light-300">
            {release_date.split("-")[0]}
          </Text>
          <Text className="text-xs ml-8 font-medium uppercase text-light-300">
            Movies
          </Text>
        </View>

      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;

const styles = StyleSheet.create({});
