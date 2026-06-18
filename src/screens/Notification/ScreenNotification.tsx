import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { IconApp } from '@components';
import { Colors } from '@assets/colors';
import { useFetchArray } from '@lib/useFetchArray';
import { api } from '@api/index';
import { INotify, } from '@api/ApiType';
import { formatDateNotify } from './formatDateNotify';
import { NotifyType } from './helper';
import { navigate } from '@navigation/rootNavigation';
import { Permission } from '@services/Permission';
import { Container, MyEmpty } from '@components/index';
import { useUser } from '@stores/user';
import Clipboard from '@react-native-clipboard/clipboard'
import MMKVStorage from '@lib/MMKVStorage';
import CardApp from '@components/CardApp';

export default function NotificationScreen() {
    const { data, onRefresh, onLoadMore, isLoading } = useFetchArray<INotify>(api.danhSachThongBao, {
        EmployeeId: useUser.getState().user?.id
    }, { init: [] });
    const onPressItem = (item: INotify) => {
        if (item.type === NotifyType.dieuXe) {
            // if (Permission.isQuanLy) {
            navigate('BottomTab', { screen: 'ScreenTrip' });
            // }
        }
        else if (item.type === NotifyType.nghiPhep) {
            if (Permission.isQuanLy) {
                navigate('ScreenRestManager');
            } else {
                navigate('ScreenRest');
            }
        }
    }
    const renderItem = ({ item }: { item: INotify & { read?: boolean } }) => (
        <CardApp
            onPress={() => onPressItem(item)}
            activeOpacity={0.85}
            style={[
                styles.itemContainer,
                !item.read && styles.unreadItem,
            ]}>
            <View style={styles.IconAppontainer}>
                <IconApp
                    name="notifications-outline"
                    size={22}
                    color={item.read ? '#999' : Colors('primary')}
                    type="Ionicons"
                />
            </View>

            <View style={styles.content}>
                <View style={styles.row}>
                    <Text
                        numberOfLines={1}
                        style={[
                            styles.title,
                            !item.read && styles.unreadTitle,
                        ]}>
                        {item.title}
                    </Text>
                    <Text style={styles.time}>{formatDateNotify(item.created_at)}</Text>
                </View>

                <Text
                    numberOfLines={2}
                    style={[
                        styles.message,
                        !item.read && styles.unreadMessage,
                    ]}>
                    {item.description}
                </Text>
            </View>
        </CardApp>
    );

    return (

        <Container
            leftBack
            title={'Thông báo'}
            rightIcon='information-circle-outline'
            rightPress={() => {
                const save = [
                    MMKVStorage.getKey('@ACCESS_TOKEN') ?? "not found ACCESS_TOKEN",
                    MMKVStorage.getKey('@TOKEN_FCM') ?? "not found TOKEN_FCM",
                    MMKVStorage.getKey('@USERNAME') ?? "not found USERNAME",
                    MMKVStorage.getKey('@PASSWORD') ?? "not found PASSWORD",
                ]
                Alert.alert('copy', save.toString())
                Clipboard.setStrings(save)
            }}
        >
            <FlatList
                data={data}
                refreshing={isLoading}
                onRefresh={onRefresh}
                onEndReached={onLoadMore}
                keyExtractor={(item) => `${item.id}`}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                ListEmptyComponent={() => <MyEmpty isLoading={isLoading} />}
            />
        </Container>

    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#F5F6FA',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        flex: 1,
        textAlign: 'center',
        fontSize: 20,
        fontWeight: '700',
        color: Colors('black'),
    },
    listContent: {
        padding: 16,
        paddingBottom: 24,
    },
    itemContainer: {
        flexDirection: 'row',
        borderRadius: 14,
        padding: 14,
    },
    unreadItem: {
        backgroundColor: '#F0F6FF',
    },
    IconAppontainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F2F2F2',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    content: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
        flex: 1,
        marginRight: 8,
    },
    unreadTitle: {
        color: Colors('primary'),
    },
    message: {
        fontSize: 14,
        color: '#666',
    },
    unreadMessage: {
        color: '#333',
    },
    time: {
        fontSize: 12,
        color: '#999',
    },
});
