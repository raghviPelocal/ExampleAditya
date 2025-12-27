import {Images} from '@assets/Images';
import {useLocale} from '@hooks/global/useLocale';

export const useDocReadyItems = () => {
  const {translate: t} = useLocale();
  return [
    {title: t('rpDocReadyInfo.panCardLabel'), imageIcon: Images.checkMark},
    {title: t('rpDocReadyInfo.aadharCardLabel'), imageIcon: Images.checkMark},
    {title: t('rpDocReadyInfo.bankAccountLabel'), imageIcon: Images.checkMark},
    {title: t('rpDocReadyInfo.yourSelfieLabel'), imageIcon: Images.smileEmoji},
    {title: t('rpDocReadyInfo.gstinLabel'), imageIcon: Images.checkMark},
  ];
};
