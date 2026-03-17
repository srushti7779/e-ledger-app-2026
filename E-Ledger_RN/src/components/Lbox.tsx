import { View, Text, Image } from 'react-native'
import React from 'react'
import { moderateScale, moderateScaleVertical } from '../styles/responsiveSize'
import Fontfamily from '../../assets/Styles/Fontfamily'

const Lbox = (props: any) => {
  return (
    <View style={{ backgroundColor: '#fff', width: moderateScale(100), height: moderateScaleVertical(120), alignItems: "center", borderRadius: 9, justifyContent: 'center' }}>
        <View>
            <View style={{alignItems:'center',flexDirection:'row'}}>
               
                <Text style={{ fontWeight: '600', fontSize: 26, color: '#202224', fontFamily:Fontfamily.regular }}>{props.name}</Text>
                
            </View>
        </View>
    </View>
  )
}

export default Lbox