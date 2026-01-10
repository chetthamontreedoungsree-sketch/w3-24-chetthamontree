import { Text, Button, StyleSheet, View, TextInput } from "react-native"; 
import { useState } from "react";
import { useRouter } from "expo-router";

export default function  Rectengle(){

         const router = useRouter()
    const [area, setArea] = useState(0)
    const [width, setWidth] = useState(0)
    const [length, setLength] = useState(0)

    function rectanglaCal(){
        var result = width * length
        setArea(result)
    }

    return(
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวนพื้นที่สี่เหลี่ยม</Text>
          
        <Text>ความกว้างคือ {width} ซม.</Text>
        <Text>ความยาวคือ  {length} ซม.</Text>
        <Text>พื้นที่สี่เหลี่ยมคือ {area} ตร.ซม</Text>

          <TextInput 
             style={styles.textInput} 
             placeholder="กรอกความกว้าง" 
             placeholderTextColor="gray" 
             value={width.toString()}
             onChangeText={(w) => setWidth(Number(w))}
             />
  
          <TextInput 
             style={styles.textInput} 
             placeholder="กรอกความยาว" 
             placeholderTextColor="gray"
             value={length.toString()}
             onChangeText={(l) => setLength(Number(l))}
              />
        
        <Button title="คำนวน" onPress={() => rectanglaCal()}/>
        </View>
    )

}

const styles = StyleSheet.create({
    box:{
        flex: 1,
        backgroundColor:"lightblue",
        justifyContent:"center",
        alignItems:"center",
        gap: 20
    },
    textTitle:{
        fontSize:22,
        fontWeight:"700",
        color:"white"
    },
    textInput:{
        borderWidth:1,
        borderColor:"white",
        width:"80%",
        borderRadius:20
    }
})