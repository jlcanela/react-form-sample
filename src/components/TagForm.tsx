import Form from '@rjsf/mantine';
import type { RJSFSchema } from '@rjsf/utils';
import validator from '@rjsf/validator-ajv8';
import '@mantine/core/styles.css';
import { JSONSchema, Schema } from "effect";
import { TagsInputWidget } from './TagInputWidget';
import type { IChangeEvent } from '@rjsf/core';


const skills = ["JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C#",
  "React",
  "Node.js",
  "DevOps",
  "UI/UX Design",
  "Data Science",
  "Project Management"];

const Skills = Schema.Literal(
  ...skills);

const Activity = Schema.Struct({
  name: Schema.String,
  date: Schema.String,
});

const UserSchema = Schema.Struct({
  name: Schema.String,
  age: Schema.Number,
  skill: Schema.Array(Skills),
  activities: Schema.Set(Activity),
});

type UserFormData = typeof UserSchema.Type;

// Generate JSON Schema
const schema = JSONSchema.make(UserSchema) as unknown as RJSFSchema;

export function TagForm() {

  const widgets = {
    TagsInputWidget//: (props: WidgetProps) => TagsInputWidget({...props, options: { enumOptions: skills.map(s => ({ label: s, value: s })) }}),
  };

  const log = (type: unknown) => console.log.bind(console, type);

  const showAlert = (msg: IChangeEvent<UserFormData, RJSFSchema>, event: React.FormEvent<HTMLFormElement>) => {
    console.log(event);
    alert(JSON.stringify(msg.formData, null, 2));
  }

  return (

    <Form
      schema={schema}
      uiSchema={{
        'ui:options': {
          orderable: false,
        },
        activities: {
          'ui:options': {
            orderable: false,
          },
        },
        skill: {
          "ui:widget": "TagsInputWidget",
        },
      }}
      widgets={widgets}
      validator={validator}
      onChange={log('changed')}
      onSubmit={showAlert}
      onError={log('errors')}
    />

  )
}

export default TagForm
