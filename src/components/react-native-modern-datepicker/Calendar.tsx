import React, { useEffect, useMemo, useRef, useState } from 'react'
import Modal from 'react-native-modal'
import moment from 'moment'
import { Colors } from '@assets/colors'
import { Log } from '@utils'
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import DatePicker from './src'
import { gregorianConfigs } from './config'
const widthScreen = Dimensions.get('screen').width

type Props = {
  onCancel?: () => void
  onSelectDate?: (date: any) => any
  dateInit?: any
}


export const Calendar = React.forwardRef(
  ({ onSelectDate, dateInit, onCancel }: Props, ref) => {
    React.useImperativeHandle(ref, () => ({
      open: () => {
        setVisible(true)
      },
      openInit: (value: string) => {
        if (value) setSelectedDate(value)
        setVisible(true)
      },
      close: () => setVisible(false),
      getValue: () => selectedDate,
    }))
    const [visible, setVisible] = useState(false)

    const CONTAINER = widthScreen * 1.2
    const HEADER = CONTAINER * 0.15
    const FOOTER = CONTAINER * 0.12
    const DATE = CONTAINER - HEADER - FOOTER
    const [selectedDate, setSelectedDate] = useState(dateInit ?? moment().format());
    const [openMonth, setOpenMonth] = useState(true)
    // console.log({ openMonth })
    return (
      <Modal
        isVisible={visible}
        style={{ justifyContent: 'center', alignItems: 'center' }}
        onBackButtonPress={() => setVisible(false)}
        onBackdropPress={() => setVisible(false)}
        avoidKeyboard={true}>
        <View style={{ width: widthScreen * 0.95, minHeight: CONTAINER, backgroundColor: '#fff', borderRadius: 5, overflow: 'hidden' }}  >
          <View style={{ flex: 1 }}   >
            <DatePicker
              style={{}}
              onSelectedChange={(date: any) => setSelectedDate(date)}
              mode="calendar"
              configs={gregorianConfigs}
              options={{ mainColor: Colors('primary') }}
              selected={selectedDate}
              onMonthYearChange={() => Log.e('onMonthYearChange')}
              onTimeChange={() => Log.e('onTimeChange')}
              onOpenMonth={setOpenMonth}

            />
          </View>
          <View style={{ flexDirection: 'row', height: widthScreen * 0.15, alignItems: "center", justifyContent: 'flex-end', paddingHorizontal: 20 }}>
            <Button disabled={openMonth}
              title="Huỷ"
              onPress={() => { setVisible(false); typeof onCancel == "function" && onCancel() }}
              style={{ color: openMonth ? '#ddd' : 'gray' }}
            />
            <View style={{ width: 20 }} />
            <Button disabled={openMonth}
              title="Đồng ý"
              onPress={() => {
                onSelectDate && onSelectDate(selectedDate)
                setVisible(false)
              }}
              style={{ color: openMonth ? '#ddd' : Colors('primary'), fontWeight: '600' }}
            />
          </View>
        </View>
      </Modal>
    )
  },
)
const Button = ({ title, onPress, style, disabled }: any) =>
  <TouchableOpacity disabled={disabled} onPress={onPress} style={[styles.button]}>
    <Text style={[{ fontSize: 16 }, style]}>{title}</Text>
  </TouchableOpacity>

const styles = StyleSheet.create({
  button: {
    width: widthScreen * 0.2,
    height: 40,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center'
  }
})