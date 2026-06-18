import React, { useState, forwardRef, useImperativeHandle } from 'react';
import {
    Modal,
    StyleSheet,
    View,
    Text,
    FlatList,
    TouchableOpacity,
    Pressable,
    Dimensions,
    ListRenderItemInfo,
} from 'react-native';
import { IconApp } from '@components';
import { IOption } from '@api/ApiType';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');


export interface ModalSheetRef {
    open: (currentId?: string | number | null) => void;
    close: () => void;
}

interface ModalSheetProps {
    data: IOption[];
    onPressItem: (item: IOption) => void;
    title?: string;
    renderItem?: (info: ListRenderItemInfo<IOption>) => React.ReactElement;
}

export const MyModalSheet = forwardRef<ModalSheetRef, ModalSheetProps>(
    ({ data = [], onPressItem, title = "Chọn danh mục", renderItem }, ref) => {
        const [isVisible, setIsVisible] = useState<boolean>(false);
        const [selectedId, setSelectedId] = useState<string | number | null>(null);

        useImperativeHandle(ref, () => ({
            open: (currentId = null) => {
                setSelectedId(currentId);
                setIsVisible(true);
            },
            close: () => setIsVisible(false),
        }));

        const handleSelect = (item: IOption) => {
            onPressItem(item);
            setIsVisible(false);
        };
        const myRenderItem = (info: ListRenderItemInfo<IOption>) => {
            const { item } = info;
            if (renderItem) {
                return renderItem(info);
            }
            const isSelected = selectedId === item.id;
            return (
                <TouchableOpacity
                    style={[styles.optionItem, isSelected && styles.selectedOptionItem]}
                    onPress={() => handleSelect(item)}
                >
                    <Text
                        style={[
                            styles.optionText,
                            isSelected && styles.selectedOptionText,
                        ]}
                    >
                        {item.label}
                    </Text>
                    {isSelected && (
                        <IconApp name="checkmark-circle" size={20} color="#2563eb" />
                    )}
                </TouchableOpacity>
            );
        };

        return (
            <Modal
                visible={isVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsVisible(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setIsVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.modalIndicator} />

                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>{title}</Text>
                        </View>

                        <FlatList
                            data={data}
                            keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
                            contentContainerStyle={styles.listContent}
                            showsVerticalScrollIndicator={false}
                            renderItem={myRenderItem}
                        />
                    </View>
                </Pressable>
            </Modal>
        );
    }
);

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: SCREEN_HEIGHT * 0.7,
        paddingBottom: 40,
    },
    modalIndicator: {
        width: 40,
        height: 5,
        backgroundColor: '#e2e8f0',
        borderRadius: 3,
        alignSelf: 'center',
        marginTop: 12,
    },
    modalHeader: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1e293b',
    },
    listContent: {
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    optionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        marginVertical: 4,
        borderRadius: 12,
    },
    selectedOptionItem: {
        backgroundColor: '#eff6ff',
    },
    optionText: {
        fontSize: 16,
        color: '#475569',
    },
    selectedOptionText: {
        color: '#2563eb',
        fontWeight: '600',
    },
});