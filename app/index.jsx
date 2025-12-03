import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
    const [isInputVisible, setIsInputVisible] = useState(false);
    const [text, setText] = useState('');
    const [isInputVisible2, setIsInputVisible2] = useState(false);
    const [text2, setText2] = useState('');

    // Состояние для текущей даты
    const [currentDate, setCurrentDate] = useState(new Date());
    
    // Функция для изменения даты (дни)
    const changeDate = (days) => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() + days);
        setCurrentDate(newDate);
    };

    // Функция для форматирования даты
    const formatDate = (date) => {
        const day = date.getDate();
        const daysOfWeek = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
        const dayOfWeek = daysOfWeek[date.getDay()];
        return `${day}\n${dayOfWeek}`;
    };
    
    
    
    let proteinCurrent = 75;
    let proteinMax = 152;
    let proteinPercent = (proteinCurrent / proteinMax) * 100 + '%';

    let fatCurrent = 50;
    let fatMax = 70;
    let fatPercent = (fatCurrent / fatMax) * 100 + '%';

    let carbCurrent = 250;
    let carbMax = 386;
    let carbPercent = (carbCurrent / carbMax) * 100 + '%';
  
    return (
    <View style={styles.container}>
        
        <View style={styles.mainContainer}>

            <View style={styles.Date}>
                <Text style={styles.TextDate}>{formatDate(currentDate)}</Text>
            </View>

            <View style={styles.CircleInMain}>
                <Text style={styles.calories}>1928</Text>
                <Text style={styles.caloriesMax}>{"из\n2134"}</Text>
            </View>

            <View style={styles.infoBar}>
                    {/* Белки (P) */}
                <View style={styles.nutritionRow}>
                    <Text style={styles.nutritionLabel}>P</Text>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFillP, { width: proteinPercent }]} />
                    </View>
                    <Text style={styles.nutritionValue}>{proteinCurrent}/{proteinMax}</Text>
                </View>
                
                {/* Жиры (F) */}
                <View style={styles.nutritionRow}>
                    <Text style={styles.nutritionLabel}>F</Text>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFillF, { width: fatPercent }]} />
                    </View>
                    <Text style={styles.nutritionValue}>{fatCurrent}/{fatMax}</Text>
                </View>
                
                {/* Углеводы (C) */}
                <View style={styles.nutritionRow}>
                    <Text style={styles.nutritionLabel}>C</Text>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFillC, { width: carbPercent }]} />
                    </View>
                    <Text style={styles.nutritionValue}>{carbCurrent}/{carbMax}</Text>
                </View>
            </View>
        </View>

        

        <View style={styles.Arrows}>
                <TouchableOpacity 
            style={styles.leftDataButton}
            onPress={() => changeDate(-1)}
            >
                <Image
                    source={require('../assets/leftArrow.png')}
                    style={styles.buttonImage}
                />
            </TouchableOpacity>

            <TouchableOpacity 
            style={styles.rightDataButton}
            onPress={() => changeDate(1)}
            >
                <Image
                    source={require('../assets/rightArrow.png')}
                    style={styles.buttonImage}
                />
            </TouchableOpacity>
        </View>
        


        <TouchableOpacity 
        style={styles.mainButton1}
        onPress={() => console.log('keyyyyyy')}
        >
            <Image
                source={require('../assets/keyboard_5643.png')}
                style={styles.buttonImage}
            />
        </TouchableOpacity>
        {isInputVisible2 && (
            <View style={styles.blockInputAi}>
                <TouchableOpacity
                style={styles.CancelButtonAI}
                onPress={() => setIsInputVisible2(!isInputVisible2)}>
                
                </TouchableOpacity>
                <TextInput
                style={styles.inputAi}
                placeholder="Введите текст..."
                value={text2}
                onChangeText={setText2}
                autoFocus={true}
                placeholderTextColor="#999"
                />
                <TouchableOpacity
                style={styles.SubmitButtonAI}
                onPress={console.log("submit")}>
                
                </TouchableOpacity>
            </View>
            
        )}


        <TouchableOpacity 
        style={styles.mainButton2}
        onPress={() => setIsInputVisible(!isInputVisible)}
        >
            <Image
                source={require('../assets/ai.png')}
                style={styles.buttonImage}
            />
        </TouchableOpacity> 
        {isInputVisible && (
            <View style={styles.blockInputAi}>
                <TouchableOpacity
                style={styles.CancelButtonAI}
                onPress={() => setIsInputVisible(!isInputVisible)}>
                
                </TouchableOpacity>
                <TextInput
                style={styles.inputAi}
                placeholder="Введите текст..."
                value={text}
                onChangeText={setText}
                autoFocus={true}
                placeholderTextColor="#999"
                />
                <TouchableOpacity
                style={styles.SubmitButtonAI}
                onPress={console.log("submit")}>
                
                </TouchableOpacity>
            </View>
            
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#868686ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  SubmitButtonAI: {
    backgroundColor: "green",
    position: "absolute",
    width: "30%",
    height: "20%",
    bottom: "6%",
    right: "10%",
    borderRadius: "30%"
  },
  CancelButtonAI: {
    backgroundColor: "red",
    position: "absolute",
    top: "2%",
    right: "3%",
    width: "15%",
    height: "10%",
    borderRadius: "10%",
  },
  blockInputAi: {
    position: "absolute",
    width: '90%',
    justifyContent: 'center', 
    height: '40%',
    borderWidth: 2,
    backgroundColor: '#868686ff',
    top: "6%",
    height: "86%",
  },
  inputAi: {
    position: "absolute",
    top: "15%",
    width: "80%",
    height: "10%",
    alignSelf: "center",
    backgroundColor: '#e0e0e0ff',
    fontSize: "200%",
  },
  Arrows: {
    flexDirection: 'row',
    justifyContent: 'center', 
    gap: '40%',
  },
  infoBar:
  {
    width: '90%',
    position: 'absolute',
    top: 10,

  },
  TextDate: {
    fontSize: 55,
    textAlign: 'center'
  },
  Date: {
    position: 'absolute',
    // left: '50%',
    // transform: [{ translateX: -25 }],
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'black',
    width: 150,
    height: 150,
    right: 15,
    bottom: 30,
    backgroundColor: '#d3d3d3ff',

  },
  calories: {
    textAlign: 'center',
    fontSize: 40,
    top: 15,
  },
  caloriesMax: {
    textAlign: 'center',
    fontSize: 30,
    top: 5,
  },

  CircleInMain: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'black',
    width: 150,
    height: 150,
    bottom: 30,
    borderRadius: 25,
    left: 15,
    backgroundColor: '#d3d3d3ff',
  },
  mainContainer: {
    position: 'absolute',
    top: "3%",
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'black',
    width: '95%',
    height: 300,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#bbbbbb5b',
  },
  mainButton1: {
    position: 'absolute',
    width: 100,
    height: 100,
    bottom: 30,
    right: 30,
    backgroundColor: 'white', 
    borderRadius: 50, 
    bordercolor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d3d3d3ff',
  },
  mainButton2: {
    position: 'absolute',
    width: 100,
    height: 100,
    bottom: 160,
    right: 30,
    backgroundColor: 'white', 
    borderRadius: 50, 
    bordercolor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d3d3d3ff',
  },
  buttonImage: {
    width: 64,
    height: 64,
    color: 'white',
    fontWeight: 'bold',
  },
  nutritionContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 200,
    },
    nutritionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    nutritionLabel: {
        fontWeight: 'bold',
        width: 20,
        fontSize: 16,
    },
    progressBar: {
        flex: 1,
        height: 8,
        backgroundColor: '#eeefffff',
        borderRadius: 4,
        marginHorizontal: 10,
        overflow: 'hidden',
    },
    progressFillP: {
        height: '100%',
        backgroundColor: '#ff0000ff', // зеленый цвет заполнения
        borderRadius: 4,
    },
    progressFillF: {
        height: '100%',
        backgroundColor: '#fffb00ff', // зеленый цвет заполнения
        borderRadius: 4,
    },
    progressFillC: {
        height: '100%',
        backgroundColor: '#0004ffff', // зеленый цвет заполнения
        borderRadius: 4,
    },
    nutritionValue: {
        fontSize: 12,
        fontWeight: 'bold',
        width: 50,
        textAlign: 'right',
    },
    
});