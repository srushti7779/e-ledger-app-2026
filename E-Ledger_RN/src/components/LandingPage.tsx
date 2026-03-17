import React from 'react';
import {Image, SafeAreaView, View} from 'react-native';

const LandingPage = (): JSX.Element => {
  return (
    <SafeAreaView>
      <View>
        <Image
          // source={require('./../../src/assests/images/tank.png')}
          source={require('./../../src/assests/images/flag.jpg')}
          style={{height: '100%'}}
        />
      </View>
    </SafeAreaView>
  );
};

export default LandingPage;
