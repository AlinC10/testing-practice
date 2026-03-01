import antfu from "@antfu/eslint-config";

export default antfu({
    stylistic: true,

    rules: {
        "no-console": "warn",
        "no-unused-vars": "warn",
    },
});
