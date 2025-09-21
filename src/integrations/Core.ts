export const EditImage = async (props: { image_urls: string[], prompt: string }) => {
    return { url: 'https://example.com/redacted_image.png' };
};

export const ExtractDataFromUploadedFile = async (props: { file_url: string, json_schema: object }) => {
    return { status: 'success', output: { content: 'dummy content' } };
};

export const InvokeLLM = async (props: { prompt: string, response_json_schema: object }) => {
    return { replacements: [] };
};