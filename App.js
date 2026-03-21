import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Button, Provider as PaperProvider, Text } from "react-native-paper";

const BUTTONS = [
  ["C", "⌫", "/", "*"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", ".", "", ""],
];

export default function App() {
  const calculate = (prev, current, op) => {
    switch (op) {
      case "+":
        return prev + current;
      case "-":
        return prev - current;
      case "*":
        return prev * current;
      case "/":
        return current === 0 ? "Erro" : prev / current;
      default:
        return current;
    }
  };

  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [isNewNumber, setIsNewNumber] = useState(true);

  const handleNumberPress = (value) => {
    if (isNewNumber) {
      setCurrentValue(value === "." ? "0." : value);
      setIsNewNumber(false);
      return;
    }

    if (value === "." && currentValue.includes(".")) {
      return;
    }

    setCurrentValue((prev) => (prev === "0" && value !== "." ? value : prev + value));
  };

  const performCalculation = () => {
    if (!operation || previousValue === null) {
      return;
    }

    const prev = Number(previousValue);
    const current = Number(currentValue);
    const result = calculate(prev, current, operation);

    setCurrentValue(String(result));
    setPreviousValue(null);
    setOperation(null);
    setIsNewNumber(true);
  };

  const handleOperationPress = (nextOperation) => {
    if (currentValue === "Erro") {
      return;
    }

    if (previousValue !== null && operation && !isNewNumber) {
      const result = calculate(Number(previousValue), Number(currentValue), operation);
      setCurrentValue(String(result));
      if (result === "Erro") {
        setPreviousValue(null);
        setOperation(null);
        setIsNewNumber(true);
        return;
      }
      setPreviousValue(String(result));
    } else {
      setPreviousValue(currentValue);
    }

    setOperation(nextOperation);
    setIsNewNumber(true);
  };

  const handleBackspace = () => {
    if (isNewNumber || currentValue === "Erro") {
      setCurrentValue("0");
      return;
    }

    const trimmed = currentValue.slice(0, -1);
    setCurrentValue(trimmed.length ? trimmed : "0");
  };

  const handlePress = (value) => {
    if (!value) return;

    if (value >= "0" && value <= "9") {
      handleNumberPress(value);
      return;
    }

    switch (value) {
      case ".":
        handleNumberPress(".");
        break;
      case "C":
        setCurrentValue("0");
        setPreviousValue(null);
        setOperation(null);
        setIsNewNumber(true);
        break;
      case "⌫":
        handleBackspace();
        break;
      case "=":
        performCalculation();
        break;
      default:
        handleOperationPress(value);
        break;
    }
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.display}>
          <Text variant="headlineLarge" style={styles.displayText} numberOfLines={1}>
            {currentValue}
          </Text>
        </View>

        <View style={styles.keyboard}>
          {BUTTONS.map((row, rowIndex) => (
            <View style={styles.row} key={`row-${rowIndex}`}>
              {row.map((label, buttonIndex) => (
                <Button
                  key={`btn-${rowIndex}-${buttonIndex}`}
                  mode="contained"
                  style={[styles.button, !label && styles.hiddenButton]}
                  labelStyle={styles.buttonLabel}
                  onPress={() => handlePress(label)}
                  disabled={!label}
                >
                  {label || " "}
                </Button>
              ))}
            </View>
          ))}
        </View>
        <StatusBar style="light" />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  display: {
    minHeight: 130,
    backgroundColor: "#1F2937",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  displayText: {
    color: "#F9FAFB",
  },
  keyboard: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    borderRadius: 12,
    justifyContent: "center",
    backgroundColor: "#374151",
  },
  buttonLabel: {
    fontSize: 20,
    color: "#FFFFFF",
  },
  hiddenButton: {
    backgroundColor: "transparent",
  },
});
