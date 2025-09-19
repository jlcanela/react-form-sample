import { createFileRoute } from '@tanstack/react-router'
import { Tabs } from '@mantine/core'

import ElectronicForm from '../components/ElectronicForm'
import {Form1} from '../components/Form1'
//import {SchemaForm} from '../components/SchemaForm'
import TagForm from '../components/TagForm'

export const Route = createFileRoute('/form')({
  component: FormTabs,
  staticData: {
    customData: 'Hello!',
  },
})

function FormTabs() {
  return (
    <div className="p-4">
      <Tabs defaultValue="custom">
        <Tabs.List>
          <Tabs.Tab value="electronic">Electronic Form</Tabs.Tab>
          <Tabs.Tab value="form1">Form 1</Tabs.Tab>
          <Tabs.Tab value="tag">Tag Form</Tabs.Tab>
        </Tabs.List>

       
        <Tabs.Panel value="electronic">
          <ElectronicForm />
        </Tabs.Panel>
        <Tabs.Panel value="form1">
          <Form1 />
        </Tabs.Panel>
       
        <Tabs.Panel value="tag">
          <TagForm />
        </Tabs.Panel>
      </Tabs>
    </div>
  )
}
