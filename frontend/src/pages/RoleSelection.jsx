
import {
  Scissors,
  UserRound,
  ShieldCheck,
  Palette,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import "./RoleSelection.css";

function RoleSelection() {
  const roles = [
    {
      title: "Customer",
      description: "Explore services, book stitching and manage your orders.",
      icon: UserRound,
      path: "/login",
    },
    {
      title: "Admin",
      description: "Manage boutique operations, customers and orders.",
      icon: ShieldCheck,
      path: "/admin/login",
    },
    {
      title: "Tailor",
      description: "View assigned orders and update stitching progress.",
      icon: Scissors,
      path: "/tailor/login",
    },
    {
      title: "Designer",
      description: "Manage design requests and customer preferences.",
      icon: Palette,
      path: "/designer/login",
    },
  ];

  return (
    <div className="role-page">

      <div className="role-container">

        <Link to="/" className="role-logo">
          <Scissors size={30} />
          <span>STITCH & STYLE</span>
        </Link>

        <p className="role-subtitle">WELCOME TO OUR BOUTIQUE</p>

        <h1>Choose Your Login</h1>

        <p className="role-description">
          Select your role to continue to your account.
        </p>

        <div className="role-grid">

          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <Link
                to={role.path}
                className="role-card"
                key={role.title}
              >
                <div className="role-icon">
                  <Icon size={30} />
                </div>

                <h2>{role.title}</h2>

                <p>{role.description}</p>

                <span className="role-action">
                  Continue <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}

        </div>

        <Link to="/" className="role-back">
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default RoleSelection;
