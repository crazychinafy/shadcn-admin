import { ContentSection } from '../components/content-section'
import { DisplayForm } from './display-form'

export function SettingsDisplay() {
  return (
    <ContentSection title='显示设置' desc='选择应用中显示的项目。'>
      <DisplayForm />
    </ContentSection>
  )
}
