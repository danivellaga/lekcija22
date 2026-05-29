import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import ProductItem from "../../components/ProductItem";
import { products } from "../../data/products";

export default function HomeScreen() {
  const [productList, setProductList] = useState<any[]>([]);

  useEffect(() => {
    setProductList(products);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Most Popular Products</Text>
      <FlatList
        data={productList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductItem item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});