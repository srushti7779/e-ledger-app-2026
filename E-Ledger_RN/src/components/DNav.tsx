import { View, Text } from 'react-native'
import React from 'react'
import { DrawerItem, DrawerItemList } from '@react-navigation/drawer'
import { moderateScaleVertical } from '../styles/responsiveSize'

const DNav = (props: any) => {
  return (
    <View>
      <View>
        {/* Header */}
        <View style={{flexDirection:'row',alignSelf:'center',marginTop:'8%',}}>
          <Text style={{fontWeight:'800',fontSize:20,color:'black'}}>E</Text>
          <Text style={{color:'red',fontWeight:'800',fontSize:20}}>-Ledger</Text>
        </View>
        <View style={{marginTop:moderateScaleVertical(55)}}>
          <DrawerItemList {...props}/>
        </View>
        


      </View>
    </View>
  )
}

export default DNav