import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import getStyles from './style';
import { BankingItem, DUMMY_BANKING_LIST } from './Constants/constants';

const BankingList = ({ navigation }) => {
    const styles = getStyles();
    const [data, setData] = useState<BankingItem[]>(DUMMY_BANKING_LIST);

    // Handler for checkbox toggle (dummy logic for now)
    const toggleSoftDelete = (id: string) => {
        setData(prev =>
            prev.map(item =>
                item.id === id ? { ...item, softDelete: !item.softDelete } : item
            )
        );
    };

    return (
        <ScrollView style={styles.container}>
            {/* Title row */}
            <View style={styles.titleRow}>
                <View style={styles.iconLarge}>
                    <Text style={{ fontSize: 18, color: '#888' }}>📄</Text>
                </View>
                <View>
                    <Text style={styles.mainTitle}>Banking</Text>
                    <Text style={styles.subtitle}>{data.length} items</Text>
                </View>
            </View>

            {data.map(item => (
                <View key={item.id} style={styles.card}>
                    {/* Name row */}
                    <View style={styles.nameRow}>
                        <View style={styles.avatarIcon}>
                            <Text style={{ fontSize: 12, color: '#fff' }}>👤</Text>
                        </View>
                        <Text style={styles.name}>{item.name}</Text>
                    </View>

                    {/* Link */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Link:</Text>
                        <TouchableOpacity onPress={() => Linking.openURL('https://google.com')}>
                            <Text style={styles.link}>{item.link}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Status */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Status:</Text>
                        <Text style={styles.value}>{item.status}</Text>
                    </View>

                    {/* Soft Delete */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Soft Delete</Text>
                        <TouchableOpacity
                            style={styles.checkbox}
                            onPress={() => toggleSoftDelete(item.id)}
                        >
                            {item.softDelete ? (
                                <View style={{
                                    width: 12,
                                    height: 12,
                                    backgroundColor: '#2675c9',
                                    borderRadius: 2,
                                }} />
                            ) : null}
                        </TouchableOpacity>
                    </View>

                    {/* Push Back Status */}
                    <View style={styles.row}>
                        <Text style={styles.label}>Push Back Status:</Text>
                        <Text style={styles.value}>{item.pushBackStatus}</Text>
                    </View>

                    {/* Action */}
                    <View style={styles.actionRow}>
                        <Text style={styles.label}>Action</Text>
                        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('CheckOfferScreen')}>
                            <Text style={styles.actionBtnText}>Resend</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('AccountAndBankInformationScreen')}>
                            <Text style={styles.actionBtnText}>View Details</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
            <View style={{ marginTop: 18, marginBottom: 24 }}>
                <TouchableOpacity style={styles.textBtn} onPress={() => { }}>
                    <Text style={styles.textBtnText}>Push Banking Date</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.textBtn, { marginTop: 8 }]} onPress={() => navigation.navigate('CheckOfferScreen')}>
                    <Text style={styles.textBtnText}>Check Offer</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default BankingList;
