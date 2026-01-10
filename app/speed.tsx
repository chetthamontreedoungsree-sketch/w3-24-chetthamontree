import { Text, Button, StyleSheet, View, TextInput } from "react-native"; 
import { useState } from "react";
import { useRouter } from "expo-router";


export default function  speed(){

    const router = useRouter()

    const [speed, setSpeed] = useState(0)
    const [distance, setDistance] = useState(0)
    const [time, setTime] = useState(0)

    function speedCal(){
        var result =distance / time
        setSpeed(result)
    }

    return(
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวนความเร็ว</Text>
    
        <Text>ระยะทาง {distance} km.</Text>
        <Text>เวลา  {time} h.</Text>
        <Text>กิโลเมตรต่อชั่วโมง {speed} (km/h) </Text>

          <TextInput 
             style={styles.textInput} 
             placeholder="ระยะทาง" 
             value={distance.toString()}
             onChangeText={(w) => setDistance(Number(w))}
             />
  
          <TextInput 
             style={styles.textInput} 
             placeholder="เวลา"
             value={time.toString()}
             onChangeText={(l) => setTime(Number(l))}
              />
        
        <Button title="คำนวน" onPress={() => speedCal()}/>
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