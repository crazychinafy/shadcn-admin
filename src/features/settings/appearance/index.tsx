import { ContentSection } from '../components/content-section'
import { AppearanceForm } from './appearance-form'

export function SettingsAppearance() {
  return (
    <ContentSection title='外观设置' desc='调整应用的字体和显示主题。'>
      <AppearanceForm />
    </ContentSection>
  )
}
