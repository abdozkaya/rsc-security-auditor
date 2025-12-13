"use server";

export async function fetchPackageJsonFromGithub(url: string) {
  try {
    let rawUrl = url;

    if (url.includes("github.com")) {
      if (url.includes("/blob/")) {
        rawUrl = url.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/");
      } 
      else {
        const cleanUrl = url.replace(/\/$/, ""); 
        rawUrl = `${cleanUrl.replace("github.com", "raw.githubusercontent.com")}/main/package.json`;
      }
    }

    const res = await fetch(rawUrl);

    if (!res.ok) {
      if (rawUrl.includes("/main/")) {
        const masterUrl = rawUrl.replace("/main/", "/master/");
        const resMaster = await fetch(masterUrl);
        if (resMaster.ok) {
          return { success: true, data: await resMaster.text() };
        }
      }
      return { success: false, error: "package.json not found. The repository may be private or the link may be incorrect." };
    }

    const text = await res.text();
    return { success: true, data: text };

  } catch (error) {
    return { success: false, error: "The GitHub connection could not be established." };
  }
}