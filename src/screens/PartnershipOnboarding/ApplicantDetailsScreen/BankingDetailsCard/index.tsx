import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';

export type BankingDetailsCardProps = {
  personName: string;             
  role: string;                   
  bankName: string;
  accountNumberMasked: string;    
  linkLabel?: string;             
  onLinkPress?: () => void;

  status?: string;                
  linkSentDate?: string;         
  responseReceivedDate?: string;  

  softDelete?: boolean;           
  onToggleSoftDelete?: (next: boolean) => void;

  pushBackStatus?: string;       
  onViewPress?: () => void;      
  onRefreshPress?: () => void; 

  
  title?: string;                 
};

const Row = ({
  label,
  children,
  styles,
}: {
  label: string;
  children: React.ReactNode;
  styles: ReturnType<typeof getStyles>;
}) => (
  <View style={styles.row}>
    <View style={styles.leftCell}>
      <Text style={styles.leftText}>{label}</Text>
    </View>
    <View style={styles.rightCell}>{children}</View>
  </View>
);

const Checkbox = ({
  checked,
  onPress,
  styles,
}: {
  checked: boolean;
  onPress?: () => void;
  styles: ReturnType<typeof getStyles>;
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.8}
    style={[styles.checkbox, checked && styles.checkboxChecked]}
  >
    {checked ? <Text style={styles.checkmark}>✓</Text> : null}
  </TouchableOpacity>
);

export const BankingDetailsCard: React.FC<BankingDetailsCardProps> = (props) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const {
    personName,
    role,
    bankName,
    accountNumberMasked,
    linkLabel = 'Account Aggressor Link',
    onLinkPress,
    status = '-',
    linkSentDate = '-',
    responseReceivedDate = '-',
    softDelete = false,
    onToggleSoftDelete,
    pushBackStatus = '-',
    onViewPress,
    onRefreshPress,
    title = 'Bank Details',
  } = props;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      <Row label="Applicant / Co-Applicant" styles={styles}>
        <Text style={styles.valueText}>{personName || '—'}</Text>
      </Row>

      <Row label="Roll" styles={styles}>
        <Text style={styles.valueText}>{role || '—'}</Text>
      </Row>

      <Row label="Account Name" styles={styles}>
        <Text style={styles.valueText}>{bankName || '—'}</Text>
      </Row>

      <Row label="Account Number" styles={styles}>
        <Text style={styles.valueText}>{accountNumberMasked || '—'}</Text>
      </Row>

      <Row label="Link" styles={styles}>
        <TouchableOpacity onPress={onLinkPress} activeOpacity={0.8}>
          <Text style={styles.linkText}>{linkLabel}</Text>
        </TouchableOpacity>
      </Row>

      <Row label="Status" styles={styles}>
        <Text style={styles.valueText}>{status}</Text>
      </Row>

      <Row label="Link Send Date" styles={styles}>
        <Text style={styles.valueText}>{linkSentDate}</Text>
      </Row>

      <Row label="Response Received" styles={styles}>
        <Text style={styles.valueText}>{responseReceivedDate}</Text>
      </Row>

      <Row label="Soft Delete" styles={styles}>
        <Checkbox
          checked={!!softDelete}
          onPress={() => onToggleSoftDelete?.(!softDelete)}
          styles={styles}
        />
      </Row>

      <Row label="Push Back Status" styles={styles}>
        <Text style={styles.valueText}>{pushBackStatus}</Text>
      </Row>

      <Row label="Action" styles={styles}>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={onViewPress} activeOpacity={0.8}>
            <Text style={styles.actionIcon}>👁</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={onRefreshPress} activeOpacity={0.8}>
            <Text style={styles.actionIcon}>↻</Text>
          </TouchableOpacity>
        </View>
      </Row>
    </View>
  );
};

export default BankingDetailsCard;
