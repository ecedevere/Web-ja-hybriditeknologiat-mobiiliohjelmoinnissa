import {  NativeStackHeaderProps } from '@react-navigation/native-stack';
import {Appbar} from 'react-native-paper';

const MyAppbar = ({navigation, back} : NativeStackHeaderProps) => {
    return(
    <Appbar.Header>
        {/* if there is a screen that we can return to (it is second screen) we can go back to home */}
        {/* if there is no screen that we can return to (it is home screen) we can not go anywhere and the value is null */}
        {back ? <Appbar.BackAction onPress={navigation.goBack} /> : null} 

        <Appbar.Content title="MD Nav Demo" />
        {/* if there is no back, show right arrow and navigate to screen SecondScreen */}
        {!back ? (
        <Appbar.Action
          icon="arrow-right"
          onPress={() => navigation.navigate('SecondScreen')}
        />
      ) : null}
    </Appbar.Header>
    );
};

export default MyAppbar;