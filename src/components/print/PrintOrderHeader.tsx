import { Text, View } from '@react-pdf/renderer';
import type { BaseAddress } from '../../app/api/apiTypes/addressApiTypes';
import type { User } from '../../app/api/apiTypes/orderApiTypes';
import type { SelectedLanguage } from '../../features/language/languageSlice';
import type { Language } from '../../shared/types';
import { formatPrintDate } from './formatPrintDate';
import { styles } from './styles';

interface PrintOrderHeaderProps {
  billingAddress: BaseAddress;
  cancelled: boolean;
  createdAt: Date;
  language: Language;
  paidAt: Date;
  selectedLanguage: SelectedLanguage;
  user: User;
}

const PrintOrderHeader = ({
  paidAt,
  billingAddress,
  user,
  createdAt,
  language,
  cancelled,
  selectedLanguage,
}: PrintOrderHeaderProps) => (
  <View style={styles.header}>
    <View style={styles.userInfo}>
      <Text style={styles.heading}>{billingAddress.name}</Text>
      <Text>{billingAddress.street}</Text>
      <Text>
        {billingAddress.zipCode} {billingAddress.city} {billingAddress.country}
      </Text>
      <Text style={styles.marginTop6}>
        {language.email}: {user.email}
      </Text>
      <Text>
        {language.phone}: {user.phoneNo}
      </Text>
    </View>

    <View style={styles.orderInfo}>
      <View>
        <Text style={styles.heading}>{language.orderDate}:</Text>
        <Text style={styles.infoBold}>
          {formatPrintDate(createdAt, selectedLanguage)}
        </Text>
      </View>
      <View style={styles.marginTop6}>
        {cancelled ? (
          <Text>{language.cancelled}</Text>
        ) : (
          <View>
            <Text style={styles.heading}>{language.paid}:</Text>
            <Text style={styles.infoBold}>
              {formatPrintDate(paidAt, selectedLanguage)}
            </Text>
          </View>
        )}
      </View>
    </View>
  </View>
);

export default PrintOrderHeader;
