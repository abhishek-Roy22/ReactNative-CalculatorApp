import {useState} from 'react';
import {Text, StyleSheet, View, FlatList} from "react-native";
import {StatusBar} from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import CalcButton from "@/components/CalcButton";

export default function Index() {
const [input, setInput] = useState("");

    const handlePress = (value) => {
        if(value === "AC") setInput('');
        else if (value === '='){
            try {
                setInput(eval(input).toString());
            }catch {
                setInput('Error');
            }
        }else {
            setInput((prev) => prev + value)
        }
    }

    // Instead of 2D array, we flatten it for FlatList
    const buttons = [
        { label: "AC", type: "utility" },
        { label: "±", type: "utility" },
        { label: "%", type: "operator" },
        { label: "/", type: "operator" },
        { label: "7" },
        { label: "8" },
        { label: "9" },
        { label: "*", type: "operator" },
        { label: "4" },
        { label: "5" },
        { label: "6" },
        { label: "-", type: "operator" },
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "+", type: "operator" },
        { label: "0", size: "wide" },
        { label: ".", type: "default" },
        { label: "=", type: "operator" },
    ];


  return (
      <>
        <LinearGradient
          colors={["#C97E00", "#8A5200"]}
          style={styles.container}
        >
          <View style={styles.display}>
              <Text style={styles.inputText}>{input || '0'}</Text>
          </View>

          <View style={styles.buttonsContainer}>
              <FlatList
                  data={buttons}
                  renderItem={({item}) => (
                      <CalcButton
                          label={item.label}
                          onPress={handlePress}
                          type={item.type}
                          size={item.size}
                      />
                  )}
                  numColumns={4}
                  keyExtractor={(item, index) => index.toString()}
                  scrollEnabled={false}
                  contentContainerStyle={styles.flatList}
              />
          </View>
        </LinearGradient>
        <StatusBar style={'light'}/>
      </>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    display: {
        flex: 2,
        justifyContent: "flex-end",
        alignItems: "flex-end",
        padding: 20,
    },
    inputText: {
        color: "#fff",
        fontSize: 60,
    },
    buttonsContainer: {
        backgroundColor: "#1C1C1C",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingVertical: 10
    },
    flatList: {
        justifyContent: "center",
        alignItems: "center",
    },
});
