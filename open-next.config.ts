// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig();

export default {
    ...config,
    cloudflare: {
        ...config.cloudflare,
        useWorkerdCondition: false,
    },
};
