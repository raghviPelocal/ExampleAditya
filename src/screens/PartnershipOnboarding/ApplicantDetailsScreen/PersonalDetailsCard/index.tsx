import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
    TextStyle,
} from 'react-native';

export type DetailItem = {
    label: string;
    value?: string | number | React.ReactNode;
    isLink?: boolean;
    onPress?: () => void;
};


type Props = {
    title?: string;
    data: DetailItem[];
    actionLabel?: string;
    onActionPress?: () => void;
    containerStyle?: ViewStyle;
    titleStyle?: TextStyle;
    buttonColor?: string;
};

const PersonalDetailsCard = memo(
    ({ title, data, actionLabel, onActionPress, containerStyle, titleStyle, buttonColor = '#4CAF50' }: Props) => {
        return (
            <View style={[styles.card, containerStyle]}>
                {!!title && <Text style={[styles.cardTitle, titleStyle]}>{title}</Text>}

                <View style={styles.table}>
                    {/* Left red column of labels */}
                    <View style={styles.leftCol}>
                        {data.map((item, idx) => (
                            <View key={`${item.label}-${idx}`} style={styles.leftCell}>
                                <Text numberOfLines={2} style={styles.leftText}>
                                    {item.label}
                                </Text>
                            </View>
                        ))}
                    </View>

                    {/* Right column of values */}
                    {/* <View style={styles.rightCol}>
                        {data.map((item, idx) => (
                            <View key={`${item.label}-v-${idx}`} style={styles.rightCell}>
                                {typeof item.value === 'string' || typeof item.value === 'number' ? (
                                    <Text numberOfLines={2} style={styles.valueText}>
                                        {item.value ?? '-'}
                                    </Text>
                                ) : (
                                    item.value || <Text style={styles.valueText}>-</Text>
                                )}
                            </View>
                        ))}

                        {!!actionLabel && (
                            <View style={styles.actionRow}>
                                <TouchableOpacity
                                    style={[styles.actionBtn, { backgroundColor: buttonColor }]} // <-- Apply buttonColor
                                    onPress={onActionPress}
                                >
                                    <Text style={styles.actionText}>{actionLabel}</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View> */}
                    <View style={styles.rightCol}>
                        {data.map((item, idx) => (
                            <View key={`${item.label}-v-${idx}`} style={styles.rightCell}>
                                {item.isLink && item.onPress ? (
                                    <TouchableOpacity onPress={item.onPress}>
                                        <Text numberOfLines={2} style={[styles.valueText, styles.linkText]}>
                                            {typeof item.value === 'string' || typeof item.value === 'number'
                                                ? item.value ?? '-'
                                                : item.value || '-'}
                                        </Text>
                                    </TouchableOpacity>
                                ) : (
                                    (typeof item.value === 'string' || typeof item.value === 'number') ? (
                                        <Text numberOfLines={2} style={styles.valueText}>
                                            {item.value ?? '-'}
                                        </Text>
                                    ) : (
                                        item.value || <Text style={styles.valueText}>-</Text>
                                    )
                                )}
                            </View>
                        ))}

                        {!!actionLabel && (
                            <View style={styles.actionRow}>
                                <TouchableOpacity
                                    style={[styles.actionBtn, { backgroundColor: buttonColor }]}
                                    onPress={onActionPress}
                                >
                                    <Text style={styles.actionText}>{actionLabel}</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        );
    }
);

export default PersonalDetailsCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E6E6E6',
        padding: 12,
        marginTop: 16,
        // subtle shadow
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#222',
        marginBottom: 10,
    },
    table: {
        flexDirection: 'row',
    },
    leftCol: {
        width: 150, // tweak based on your design
        backgroundColor: '#C81E3A', // brand red for label column
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        paddingVertical: 8,
    },
    leftCell: {
        minHeight: 40,
        justifyContent: 'center',
        paddingHorizontal: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'rgba(255,255,255,0.2)',
    },
    leftText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    rightCol: {
        flex: 1,
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        paddingVertical: 8,
        backgroundColor: '#FAFAFA',
        borderLeftWidth: 0,
    },
    rightCell: {
        minHeight: 40,
        justifyContent: 'center',
        paddingHorizontal: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#E6E6E6',
    },
    valueText: {
        color: '#222',
        fontSize: 13,
    },
    actionRow: {
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    actionBtn: {
        height: 38,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: '#F3F3F3',
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionText: {
        color: '#fff',
        fontWeight: '600',
    },
    linkText: {
        color: '#2F6FFF',
        textDecorationLine: 'underline',
    },
});