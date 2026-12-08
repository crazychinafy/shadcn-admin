import { ContentSection } from '../components/content-section'
import { ProfileForm } from './profile-form'

export function SettingsProfile() {
  return (
    <ContentSection title='个人资料' desc='管理其他用户能看到的个人资料。'>
      <ProfileForm />
    </ContentSection>
  )
}
