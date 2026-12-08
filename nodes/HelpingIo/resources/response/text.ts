import type {
	IDataObject,
	IExecuteSingleFunctions,
	INodeExecutionData,
} from 'n8n-workflow';

type OutputPart = { type?: string; text?: string };
type OutputItem = { type?: string; content?: OutputPart[] };

/** Adds `output_text`: the model's answer as one string, as the OpenAI SDKs do. */
export async function addOutputText(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
): Promise<INodeExecutionData[]> {
	return items.map((item) => {
		const output = (item.json.output ?? []) as OutputItem[];
		const outputText = output
			.filter((entry) => entry.type === 'message')
			.flatMap((entry) => entry.content ?? [])
			.filter((part) => part.type === 'output_text')
			.map((part) => part.text ?? '')
			.join('');
		return { ...item, json: { ...(item.json as IDataObject), output_text: outputText } };
	});
}
