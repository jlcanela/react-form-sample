// ElectronicForm.tsx
import Form from "@rjsf/mantine";
import type { RJSFSchema } from "@rjsf/utils";
import validator from "@rjsf/validator-ajv8";
import "@mantine/core/styles.css";


interface CustomFormProps {
    schema: RJSFSchema
}

export const CustomForm: React.FC<CustomFormProps> = ({ schema }) => {
    return <Form schema={schema} validator={validator} />
}