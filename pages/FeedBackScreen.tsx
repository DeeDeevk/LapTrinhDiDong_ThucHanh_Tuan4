import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";

const FeedBackScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.productContainer}>
        <Image
          source={{
            uri: "https://bizweb.dktcdn.net/100/269/619/products/ok.png?v=1512112339080"
          }}
          style={styles.productImage}
        />
        <Text style={styles.productText}>
          USB Bluetooth Music Receiver HJX-001 - Biến loa thường thành loa
          bluetooth
        </Text>
      </View>

      <View style={styles.star}>
        <Text style={styles.title}>Cực kỳ hài lòng</Text>
        <Text style={styles.starIcon}>⭐ ⭐ ⭐ ⭐ ⭐</Text>
      </View>

      {/* Rating
      <View style={styles.ratingContainer}>
        {Array.from({ length: 5 }).map((_, i) => (
          <FontAwesome key={i} name="star" size={28} color="gold" />
        ))}
      </View> */}

      <TouchableOpacity style={styles.imageButton}>
        <Text style={styles.imageButtonText}>📷 Thêm hình ảnh</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.textArea}
        placeholder="Hãy chi sẻ những điều bạn thích về sản phẩm"
        multiline
      />
      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitText}>Gửi</Text>
      </TouchableOpacity>
    </View>
  );
}

export default FeedBackScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 50
  },
  productContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  productImage: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    marginRight: 10,
  },
  productText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    alignSelf: "center",
    marginVertical: 10,
  },
  ratingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  imageButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
  },
  imageButtonText: {
    marginLeft: 10,
    fontWeight: "500",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
    height: 250,
    marginBottom: 10,
    textAlignVertical: "top",
  },
  link: {
    color: "blue",
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  star:{
    alignItems: 'center',
    marginBottom: 20
  },
  starIcon:{
    fontSize: 25
  }
});