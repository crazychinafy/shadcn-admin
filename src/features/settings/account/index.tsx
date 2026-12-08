import { ContentSection } from '../components/content-section'
import { AccountForm } from './account-form'

export function SettingsAccount() {
  return (
    <ContentSection title='账户设置' desc='更新账户信息和语言偏好。'>
      <AccountForm />
    </ContentSection>
  )
}
