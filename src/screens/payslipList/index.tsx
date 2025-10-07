import React from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { setSelectedPayslip } from "../../redux/slices/payslipSlice";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { formatDateRange } from "../../utils/helper";
import styles from "./styles";

const PayslipList = () => {
    const payslips = useSelector((state: RootState) => state.payslip.payslips);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const handleSelectPayslip = (id: string) => {
        dispatch(setSelectedPayslip(id));
        navigation.navigate("Payslip Details" as never);
    };

    return (
        <View style={styles.container}>
            <Text
                style={styles.title}
                accessibilityRole="header"
                accessibilityLevel={1}
            >
                My Payslips
            </Text>

            {payslips.length === 0 ? (
                <View
                    style={styles.emptyContainer}
                    accessibilityRole="text"
                    accessibilityLabel="No payslips available"
                >
                    <Feather
                        name="inbox"
                        size={48}
                        color="#9CA3AF"
                        accessibilityLabel="Empty inbox icon"
                    />
                    <Text style={styles.emptyText}>No payslips available</Text>
                </View>
            ) : (
                <FlatList
                    data={payslips}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        const dateRange = formatDateRange(item.fromDate, item.toDate);
                        const fileExtension = item.fileName?.split(".").pop()?.toUpperCase() ?? "FILE";
                        const accessibilityLabel = `Payslip for period ${dateRange}, ${fileExtension} file`;

                        return (
                            <TouchableOpacity
                                onPress={() => handleSelectPayslip(item.id)}
                                activeOpacity={0.9}
                                style={styles.card}
                                accessibilityRole="button"
                                accessibilityLabel={accessibilityLabel}
                                accessibilityHint="Double tap to view payslip details"
                            >
                                <View style={styles.row}>
                                    <Feather
                                        name="calendar"
                                        size={20}
                                        color="#6366F1"
                                        accessibilityLabel="Calendar icon"
                                    />
                                    <Text style={styles.dateText}>
                                        {dateRange}
                                    </Text>
                                </View>

                                <View style={styles.rowBetween}>
                                    <View style={styles.fileTypeTag}>
                                        <Feather
                                            name="file-text"
                                            size={14}
                                            color="#4F46E5"
                                            accessibilityLabel="File type icon"
                                        />
                                        <Text style={styles.fileTypeText}>
                                            {fileExtension}
                                        </Text>
                                    </View>
                                    <Feather
                                        name="chevron-right"
                                        size={20}
                                        color="#9CA3AF"
                                        accessibilityLabel="Navigate to details"
                                    />
                                </View>
                            </TouchableOpacity>
                        );
                    }}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    showsVerticalScrollIndicator={false}
                    accessibilityRole="list"
                    accessibilityLabel="List of payslips"
                />
            )}
        </View>
    );
};

export default PayslipList;
