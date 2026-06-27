import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { updateCount } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
const search = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: movies,
    loading: moviesLoading,
    refetch: loadMovies,
    reset,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: searchQuery }), false);

  useEffect(() => {
    const timeoutId = setTimeout( async () => {
      if (searchQuery.trim()) {
        await loadMovies();
        if (movies?.length>0 && movies?.[0]) {
          updateCount(searchQuery,movies[0]);
        }
       
      } else {
        reset();
      }
      
    },500);
    return ()=>clearTimeout(timeoutId);
  },[searchQuery]);

  // useEffect(()=>{
  //    if (movies?.length>0 && movies?.[0]) {
  //         updateCount(searchQuery,movies[0]);
  //       } 
  // },[movies])

  return (
    <View className="flex-1 bg-primary ">
      <Image
        source={images.bg}
        className="absolute flex-1 w-full z-0"
        resizeMode="cover"
      />
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 20,
          paddingRight: 5,
          marginBottom: 10,
        }}
        numColumns={3}
        renderItem={({ item }) => <MovieCard {...item} />}
        className="mt-2 pb-32"
        scrollEnabled={false}
        ListHeaderComponent={
          <>
            <View className="w-full mt-20 justify-center items-center">
              <Image source={icons.logo} />
            </View>

            <View className="w-full my-5 justify-center items-center">
              <SearchBar
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
                placeholder="Search movies"
              />
            </View>

            {moviesLoading && (
              <ActivityIndicator
                className="my-3"
                size="large"
                color="#0000ff"
              />
            )}
            {moviesError && (
              <Text className="text-white">{moviesError.message}</Text>
            )}

            {!moviesLoading &&
              !moviesError &&
              searchQuery.trim() &&
              movies?.length > 0 && (
                <Text className="my-5 text-white text-xl font-bold">
                  Search Result for {}
                  <Text className="text-accent">{searchQuery}</Text>
                </Text>
              )}
          </>
        }
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchQuery.trim()
                  ? "No movies found"
                  : "Start typing to search for movies"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default search;

const styles = StyleSheet.create({});
