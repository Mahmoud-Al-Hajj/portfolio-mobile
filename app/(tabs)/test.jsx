import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
const HomePage = () => {
  const students = [
    { id: 1, name: "Alice", email: "alice@gmail.com" },
    { id: 2, name: "Bob", email: "bob@gmail.com" },
    { id: 3, name: "Charlie", email: "charlie@gmail.com" },
  ];

  let x = 0;

  const Student = ({ name, email }) => {
    return (
      <View>
        <Text>{name}</Text>
        <Text>{email}</Text>
      </View>
    );
  };
  const PressHandler = () => {
    x++;
    console.log("Text pressed", x);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text} onPress={PressHandler}>
        Hello to React Native
      </Text>
      <Button title="Click Me" onPress={() => console.log("Button pressed")} />

      <TouchableHighlight
        onPress={() => {
          PressHandler();
          Alert.alert("Image pressed");
        }}
      >
        <Image
          source={{ uri: "app/assets/images/favicon.png" }}
          style={{ width: 100, height: 100 }}
          resizeMode="contain"
        />
      </TouchableHighlight>

      <FlatList
        data={students}
        renderItem={({ item }) => (
          <Student name={item.name} email={item.email} />
        )}
        keyExtractor={(item) => item.id.toString()}
      />

      <Switch
        value={true}
        colors={{ true: "#f00", false: "#00f" }}
        onValueChange={() => console.log("Switch toggled")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#e16262ff",
    alignItems: "center",
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default HomePage;
// const HomePage = () => {
// or
// function function_name(){}
// react native is for mobile development so we cannot use a div. the view will adjust based on the OS.
// Text is like the View.
