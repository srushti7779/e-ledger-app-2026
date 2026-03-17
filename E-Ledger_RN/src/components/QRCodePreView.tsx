import React, {useRef} from 'react';
import QRCode from 'react-native-qrcode-svg';

const QRCodePreview = (value: any) => {
  const qrRef = useRef(null);

  // Example of using QRCode with qrRef
  return <QRCode value={value} size={200} ref={qrRef} />;
};

export default QRCodePreview;
