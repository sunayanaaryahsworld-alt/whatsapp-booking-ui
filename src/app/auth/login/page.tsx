// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// type BusinessRole = "admin" | "employee" | "super_admin";

// export default function LoginOwner() {
//   const router = useRouter();
  
//   const [mobile, setMobile] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState<BusinessRole>("admin");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   /* ===============================
//      AUTO REDIRECT IF LOGGED IN
//   =============================== */
//   useEffect(() => {
//     try {
//       const userRaw = localStorage.getItem("salon_user");
//       const token = localStorage.getItem("token");

//       if (!userRaw || !token) return;

//       const user = JSON.parse(userRaw);

//       if (["admin", "employee", "super_admin"].includes(user.role)) {
//         router.replace("/owner/dashboard");
//       }
//     } catch {
//       localStorage.clear();
//     }
//   }, [router]);

//   /* ===============================
//      LOGIN HANDLER
//   =============================== */
//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       // Clear old session
//       localStorage.clear();

//       const res = await fetch("https://cutpointbackend.onrender.com/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password, role }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Login failed");

//       if (!data.token || !data.user) {
//         throw new Error("Invalid server response");
//       }

//       if (data.user.role === "customer") {
//         throw new Error("Please login from Customer App");
//       }

//       /* ===============================
//          SAVE SESSION (STANDARDIZED)
//       =============================== */
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("salon_user", JSON.stringify(data.user));
//       localStorage.setItem("owner_uid", data.user.uid);
//       localStorage.setItem("owner_name", data.user.name);

//       console.log("userdata", data);
  

//       document.cookie = `token=${data.token}; path=/; max-age=86400`;

//       /* ===============================
//          🔥 TRIGGER HEADER UPDATE EVENT 🔥
//          This tells the header to immediately 
//          update and show the profile icon
//       =============================== */
//       window.dispatchEvent(new Event("user-login"));
      
//       // Small delay to ensure state updates
//       setTimeout(() => {
//         window.dispatchEvent(new Event("storage"));
//       }, 100);

//       /* ===============================
//          REDIRECT
//       =============================== */
//       router.replace("/owner/dashboard");
//     } catch (err: any) {
//       setError(err.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ===============================
//      UI
//   =============================== */
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-linen">
//       <form
//         onSubmit={handleLogin}
//         className="bg-white p-8 rounded-xl w-full max-w-md space-y-6 shadow-lg"
//       >
//         <h1 className="text-3xl font-bold text-center text-cocoa">
//           Partner Login
//         </h1>

//         {error && (
//           <p className="text-red-600 text-sm text-center font-medium">
//             {error}
//           </p>
//         )}

//         {/* ROLE */}
//         <select
//           value={role}
//           onChange={(e) => setRole(e.target.value as BusinessRole)}
//           className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
//         >
//           <option value="admin">Owner</option>
//           <option value="employee">Employee</option>
//           <option value="super_admin">Super Admin</option>
//         </select>
        
//         {/* EMAIL */}
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
//           required
//         />

//         {/* PASSWORD */}
//         <div className="relative">
//           <input
//             type={showPassword ? "text" : "password"}
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
//             required
//           />
//           <button
//             type="button"
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-taupe"
//           >
//             {showPassword ? "Hide" : "Show"}
//           </button>
//         </div>

//         {/* SUBMIT */}
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-cocoa hover:bg-cocoa/90 text-white py-3 rounded font-bold transition"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         {/* REGISTER */}
//         <p className="text-sm text-center">
//           New business?{" "}
//           <Link
//             href="/auth/register/owner"
//             className="text-goldDark font-bold hover:underline"
//           >
//             Register here
//           </Link>
//         </p>
//       </form>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type BusinessRole = "admin" | "employee" | "super_admin";

export default function LoginOwner() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [role, setRole] = useState<BusinessRole>("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ===============================
     AUTO REDIRECT IF LOGGED IN
  =============================== */
  useEffect(() => {
    try {
      const userRaw = localStorage.getItem("salon_user");
      const token = localStorage.getItem("token");

      if (!userRaw || !token) return;

      const user = JSON.parse(userRaw);

      if (user?.role === "employee") {
        router.replace("/receptionist/dashboard");
      } else {
        router.replace("/owner/dashboard");
      }
    } catch {
      localStorage.clear();
    }
  }, []);

  /* ===============================
     LOGIN HANDLER
  =============================== */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      localStorage.clear();

      /* ===============================
         ROLE BASED PAYLOAD
      =============================== */
      const payload =
        role === "employee"
          ? { phone: mobile }
          : { email, password };

      /* ===============================
         LOGIN FUNCTION
      =============================== */
      const loginUser = async (
        role: BusinessRole,
        payload: any
      ) => {
        let url = "";

        if (role === "employee") {
          url =
            "https://cutpointbackend.onrender.com/api/auth/employee/login";
        } else {
          url =
            "https://cutpointbackend.onrender.com/api/auth/login";
        }

        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        return res;
      };

      /* ===============================
         CALL LOGIN
      =============================== */
      const res = await loginUser(role, payload);
      const data = await res.json();

      console.log("LOGIN RESPONSE 👉", data);

      if (!res.ok) {
        throw new Error(data?.error || "Login failed");
      }

      /* ===============================
         NORMALIZE USER
      =============================== */
      const user =
        data.user ??
        (data.employee
          ? { ...data.employee, role: "employee" }
          : null);

      if (!user) {
        throw new Error("Invalid server response");
      }

      if (user.role === "customer") {
        throw new Error("Please login from Customer App");
      }

      /* ===============================
         SAVE SESSION
      =============================== */
      localStorage.setItem("token", data.token || "");
      localStorage.setItem("salon_user", JSON.stringify(user));
      localStorage.setItem("owner_uid", user.uid || "");
      localStorage.setItem("owner_name", user.name || "");

      document.cookie = `token=${data.token || ""}; path=/; max-age=86400`;

      /* ===============================
         HEADER UPDATE EVENT
      =============================== */
      window.dispatchEvent(new Event("user-login"));

      setTimeout(() => {
        window.dispatchEvent(new Event("storage"));
      }, 100);

      /* ===============================
         ROLE BASED REDIRECT
      =============================== */
      if (user.role === "employee") {
        router.replace("/receptionist/dashboard");
      } else {
        router.replace("/owner/dashboard");
      }
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  /* ===============================
     UI
  =============================== */
  return (
    <div className="min-h-screen flex items-center justify-center bg-linen">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl w-full max-w-md space-y-6 shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center text-cocoa">
          Partner Login
        </h1>

        {error && (
          <p className="text-red-600 text-sm text-center font-medium">
            {error}
          </p>
        )}

        {/* ROLE */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as BusinessRole)}
          className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
        >
          <option value="admin">Owner</option>
          <option value="employee">Employee</option>
          <option value="super_admin">Super Admin</option>
        </select>

        {/* EMPLOYEE LOGIN */}
        {role === "employee" ? (
          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
            required
          />
        ) : (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-gold"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-taupe"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cocoa hover:bg-cocoa/90 text-white py-3 rounded font-bold transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center">
          New business?{" "}
          <Link
            href="/auth/register/owner"
            className="text-goldDark font-bold hover:underline"
          >
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
