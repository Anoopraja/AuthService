import { useState } from "react";
import { Check, Copy, KeyRound } from "lucide-react";
import { apiBaseURL } from "../api/client.js";
import { useToast } from "../context/ToastContext.jsx";

export default function TenantApiPanel({ projectId }) {
  const [copiedEndpoint, setCopiedEndpoint] = useState("");
  const toast = useToast();
  const baseUrl = apiBaseURL.replace(/\/+$/, "");
  const projectPath = `/tenant/${encodeURIComponent(projectId)}`;
  const endpoints = [
    {
      method: "POST",
      path: `${projectPath}/register`,
      title: "Register a project user",
      description: "Creates an account using the project's non-admin default role.",
      body: '{ "name": "Avery Lee", "email": "avery@example.com", "password": "••••••••" }',
    },
    {
      method: "POST",
      path: `${projectPath}/login`,
      title: "User login",
      description: "Signs in a non-admin project role and returns an access token.",
      body: '{ "email": "avery@example.com", "password": "••••••••" }',
    },
    {
      method: "POST",
      path: `${projectPath}/admin/login`,
      title: "Admin login",
      description: "Signs in only accounts assigned the Admin role.",
      body: '{ "email": "admin@example.com", "password": "••••••••" }',
    },
    {
      method: "GET",
      path: `${projectPath}/me`,
      title: "Current user profile",
      description: "Requires Authorization: Bearer <accessToken>.",
    },
    {
      method: "GET",
      path: `${projectPath}/admin/me`,
      title: "Current admin profile",
      description: "Requires an Admin access token.",
    },
  ];

  async function copyEndpoint(endpoint) {
    try {
      await navigator.clipboard.writeText(`${baseUrl}${endpoint.path}`);
      setCopiedEndpoint(endpoint.path);
      toast("Endpoint copied.");
      window.setTimeout(() => setCopiedEndpoint(""), 1600);
    } catch {
      toast("Could not copy endpoint. Select and copy the URL manually.", true);
    }
  }

  return (
    <section className="panel tenant-api-panel" aria-labelledby="tenant-api-title">
      <div className="panel-heading">
        <span className="project-icon"><KeyRound size={22} /></span>
        <div>
          <h2 id="tenant-api-title">Tenant API</h2>
          <p>Project-scoped authentication endpoints for your application.</p>
        </div>
      </div>

      <div className="tenant-api-base">
        <span>API base URL</span>
        <code>{baseUrl}</code>
      </div>

      <div className="tenant-api-list">
        {endpoints.map((endpoint) => {
          const isCopied = copiedEndpoint === endpoint.path;
          return (
            <article className="tenant-api-endpoint" key={endpoint.path}>
              <div className="tenant-api-endpoint-main">
                <span className={`tenant-api-method ${endpoint.method === "GET" ? "get" : "post"}`}>
                  {endpoint.method}
                </span>
                <div className="tenant-api-endpoint-copy">
                  <strong>{endpoint.title}</strong>
                  <code>{endpoint.path}</code>
                  <p>{endpoint.description}</p>
                  {endpoint.body && <pre>{endpoint.body}</pre>}
                </div>
              </div>
              <button
                className="icon-btn tenant-api-copy"
                type="button"
                aria-label={`Copy ${endpoint.title} URL`}
                title="Copy endpoint URL"
                onClick={() => copyEndpoint(endpoint)}
              >
                {isCopied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </article>
          );
        })}
      </div>

      <p className="tenant-api-note">
        Login responses return an access token. Send it as a Bearer token to protected profile endpoints.
      </p>
    </section>
  );
}