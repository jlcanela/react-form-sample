// ElectronicForm.tsx
import Form from "@rjsf/mantine";
import type { RJSFSchema } from "@rjsf/utils";
import validator from "@rjsf/validator-ajv8";
import "@mantine/core/styles.css";

const schema: RJSFSchema = {
    title: "Device Info",
    type: "object",
    properties: {
        device: {
            type: "string",
            title: "Device",
            enum: ["tv", "phone"],
        },
        brand: {
            type: "string",
            title: "Brand",
            enum: ["samsung", "philips"],
        },
        model: {
            type: "string",
            title: "Model",
            enum: ["A1", "B2"],
        },
    },
    required: ["device", "brand", "model"],
};

export default function ElectronicForm() {
    const log = (type: string) => (formData: unknown) => {
        // You may replace this with your application logic
        // eslint-disable-next-line no-console
        console.log(type, formData);
    };

    return (
        <Form
            schema={schema}
            validator={validator}
            onChange={log("changed")}
            onSubmit={log("submitted")}
            onError={log("errors")}
        />
    );
}
