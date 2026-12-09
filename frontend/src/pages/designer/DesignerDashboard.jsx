
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Scissors,
  LayoutDashboard,
  ClipboardList,
  Images,
  Ruler,
  Palette,
  Send,
  LogOut,
  UserRound,
  Upload,
  CheckCircle,
  Clock,
  Eye,
  FileImage,
  X
} from "lucide-react";
import "./DesignerDashboard.css";

const API_URL = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api";

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "requests", label: "Customer Requests", icon: ClipboardList },
  { id: "photos", label: "Customer Photos", icon: Images },
  { id: "measurements", label: "Measurements", icon: Ruler },
  { id: "studio", label: "Design Studio", icon: Palette },
  { id: "approval", label: "Approval Status", icon: Send }
];

function formatDate(value) {
  if (!value) return "Not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function getStatus(status) {
  if (!status) return "Pending";

  const value = String(status).toLowerCase();

  if (value.includes("progress") || value.includes("working")) {
    return "In Progress";
  }

  if (value.includes("complete")) {
    return "Completed";
  }

  return status;
}

function DesignerDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("dashboard");
  const [requests, setRequests] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [designFiles, setDesignFiles] = useState({});
  const [approvalStatuses, setApprovalStatuses] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load actual orders and each customer's saved design preferences.
  useEffect(() => {
    let cancelled = false;

    const loadDesignerRequests = async () => {
      setLoading(true);
      setError("");

      try {
        const ordersResponse = await fetch(`${API_URL}/orders`);

        if (!ordersResponse.ok) {
          throw new Error("Unable to load customer orders.");
        }

        const ordersData = await ordersResponse.json();

        const orders = Array.isArray(ordersData)
          ? ordersData
          : ordersData.content || [];

        const connectedRequests = await Promise.all(
          orders.map(async (order) => {
            const customerId = order.customerId;

            let preference = null;

            if (customerId) {
              try {
                const preferenceResponse = await fetch(
                  `${API_URL}/design-preferences/${customerId}`
                );

                if (preferenceResponse.ok) {
                  preference = await preferenceResponse.json();
                } else if (preferenceResponse.status !== 404) {
                  console.warn(
                    `Could not load preferences for customer ${customerId}`
                  );
                }
              } catch (preferenceError) {
                console.error("Preference loading error:", preferenceError);
              }
            }

            const orderId = order.id;

            return {
              id: orderId,
              displayId: `ORD${String(orderId).padStart(3, "0")}`,
              customerId,
              customer:
                order.customer ||
                order.customerName ||
                order.customerFullName ||
                `Customer ${customerId || ""}`,
              email: order.email || "",
              phone: order.customerPhone || order.phone || "",
              garment:
                preference?.outfit ||
                order.serviceName ||
                order.service ||
                "Not specified",
              service:
                order.serviceName ||
                order.service ||
                "Stitching Service",
              fabric: preference?.fabric || "Not specified",
              color: preference?.color || "Not specified",
              neckline: preference?.neckline || "Not specified",
              sleeves: preference?.sleeves || "Not specified",
              fit: preference?.fit || "Not specified",
              deadline: formatDate(
                order.preferredDeliveryDate || order.deliveryDate
              ),
              date: formatDate(order.orderDate || order.date),
              status: getStatus(order.status),
              approval: "Not Sent",
              measurements: {
                bust: order.bust || "",
                waist: order.waist || "",
                hip: order.hip || "",
                shoulder: order.shoulder || "",
                armhole: order.armhole || "",
                sleeveLength: order.sleeveLength || "",
                blouseLength: order.blouseLength || "",
                kurtiLength: order.kurtiLength || "",
                pantLength: order.pantLength || "",
                inseam: order.inseam || ""
              },
              requirements:
                preference?.instructions ||
                order.specialInstructions ||
                "No additional instructions provided.",
              referenceImage: preference?.referenceImage || "",
              referenceImageName:
                preference?.referenceImageName || "",
              hasPreferences: Boolean(preference)
            };
          })
        );

        if (!cancelled) {
          setRequests(connectedRequests);

          if (connectedRequests.length > 0) {
            setSelectedOrderId(connectedRequests[0].id);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to connect to the backend.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDesignerRequests();

    return () => {
      cancelled = true;
    };
  }, []);

  const selectedOrder = requests.find(
    (request) => String(request.id) === String(selectedOrderId)
  );

  const totalRequests = requests.length;

  const pendingRequests = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const inProgressRequests = requests.filter(
    (request) => request.status === "In Progress"
  ).length;

  const sentApprovals = Object.values(approvalStatuses).filter(
    (status) => status === "Sent for Approval"
  ).length;

  const pageTitle = {
    dashboard: "Dashboard",
    requests: "Customer Requests",
    photos: "Customer Photos",
    measurements: "Measurements & Requirements",
    studio: "Design Studio",
    approval: "Approval Status"
  };

  const changeSection = (section) => {
    setActiveSection(section);
    setPreviewImage(null);
  };

  const handleDesignUpload = (event) => {
    const file = event.target.files[0];

    if (!file || !selectedOrder) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setDesignFiles((current) => {
      if (current[selectedOrder.id]?.startsWith("blob:")) {
        URL.revokeObjectURL(current[selectedOrder.id]);
      }

      return {
        ...current,
        [selectedOrder.id]: imageUrl
      };
    });

    setApprovalStatuses((current) => ({
      ...current,
      [selectedOrder.id]: "Ready to Send"
    }));

    event.target.value = "";
  };

  const handleSendApproval = (orderId) => {
    if (!designFiles[orderId]) {
      alert("Please upload a completed design first.");
      return;
    }

    setApprovalStatuses((current) => ({
      ...current,
      [orderId]: "Sent for Approval"
    }));

    alert(
      "Design marked as sent in this dashboard. Customer notification and permanent approval tracking require backend integration."
    );
  };

  const renderOrderSelector = () => (
    <div className="designer-order-selector">
      <label>Select Customer Order</label>
      <select
        value={selectedOrderId ?? ""}
        onChange={(event) => setSelectedOrderId(event.target.value)}
      >
        {requests.map((request) => (
          <option key={request.id} value={request.id}>
            {request.displayId} - {request.customer}
          </option>
        ))}
      </select>
    </div>
  );

  const renderCustomerSummary = () => (
    <div className="designer-customer-summary">
      <div>
        <span>Order ID</span>
        <strong>{selectedOrder.displayId}</strong>
      </div>
      <div>
        <span>Customer Name</span>
        <strong>{selectedOrder.customer}</strong>
      </div>
      <div>
        <span>Clothing Type</span>
        <strong>{selectedOrder.garment}</strong>
      </div>
      <div>
        <span>Stitching Service</span>
        <strong>{selectedOrder.service}</strong>
      </div>
      <div>
        <span>Fabric</span>
        <strong>{selectedOrder.fabric}</strong>
      </div>
      <div>
        <span>Preferred Colour</span>
        <strong>{selectedOrder.color}</strong>
      </div>
    </div>
  );

  return (
    <div className="designer-dashboard-page">
      <header className="designer-navbar">
        <div className="designer-navbar-inner">
          <div className="designer-brand">
            <span className="designer-brand-icon">
              <Scissors size={22} />
            </span>
            <span>STITCH & STYLE</span>
          </div>

          <nav className="designer-nav-links">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => changeSection(item.id)}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            className="designer-logout-btn"
            onClick={() => navigate("/designer/login")}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <main className="designer-dashboard-container">
        <div className="designer-page-heading">
          <div>
            <p className="designer-eyebrow">DESIGNER WORKSPACE</p>
            <h1>{pageTitle[activeSection]}</h1>
            <p>Manage customer requests and create beautiful designs.</p>
          </div>
        </div>

        {loading ? (
          <section className="designer-content-card">
            <p>Loading real customer orders and design preferences...</p>
          </section>
        ) : error ? (
          <section className="designer-content-card">
            <h2>Unable to Load Customer Requests</h2>
            <p>{error}</p>
            <button
              className="designer-primary-btn"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </section>
        ) : requests.length === 0 ? (
          <section className="designer-content-card">
            <h2>No Customer Orders Found</h2>
            <p>
              Customer orders will appear here after they are created
              in the customer panel.
            </p>
          </section>
        ) : !selectedOrder ? (
          <section className="designer-content-card">
            <p>Please select a customer order.</p>
          </section>
        ) : (
          <>
            {activeSection === "dashboard" && (
              <>
                <section className="designer-welcome-section">
                  <div>
                    <p className="designer-eyebrow">WELCOME BACK</p>
                    <h2>Ready to create something beautiful?</h2>
                    <p>
                      View real customer requirements, measurements
                      and reference photos.
                    </p>
                    <button
                      className="designer-primary-btn"
                      onClick={() => changeSection("requests")}
                    >
                      View Customer Requests
                    </button>
                  </div>
                  <div className="designer-welcome-icon">
                    <Scissors size={42} />
                  </div>
                </section>

                <section className="designer-stats-grid">
                  <div className="designer-stat-card">
                    <div className="designer-stat-icon">
                      <ClipboardList size={21} />
                    </div>
                    <div>
                      <h3>{totalRequests}</h3>
                      <p>Total Requests</p>
                    </div>
                  </div>

                  <div className="designer-stat-card">
                    <div className="designer-stat-icon">
                      <Clock size={21} />
                    </div>
                    <div>
                      <h3>{pendingRequests}</h3>
                      <p>Pending Requests</p>
                    </div>
                  </div>

                  <div className="designer-stat-card">
                    <div className="designer-stat-icon">
                      <Palette size={21} />
                    </div>
                    <div>
                      <h3>{inProgressRequests}</h3>
                      <p>In Progress</p>
                    </div>
                  </div>

                  <div className="designer-stat-card">
                    <div className="designer-stat-icon">
                      <CheckCircle size={21} />
                    </div>
                    <div>
                      <h3>{sentApprovals}</h3>
                      <p>Sent for Approval</p>
                    </div>
                  </div>
                </section>

                <section className="designer-content-card">
                  <div className="designer-section-heading">
                    <div>
                      <h2>Recent Customer Requests</h2>
                      <p>Actual orders from the customer database.</p>
                    </div>
                    <button
                      className="designer-text-btn"
                      onClick={() => changeSection("requests")}
                    >
                      View All
                    </button>
                  </div>

                  <div className="designer-table-wrapper">
                    <table className="designer-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Garment</th>
                          <th>Deadline</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {requests.map((request) => (
                          <tr key={request.id}>
                            <td>{request.displayId}</td>
                            <td>{request.customer}</td>
                            <td>{request.garment}</td>
                            <td>{request.deadline}</td>
                            <td>
                              <span className={`designer-status ${
                                request.status === "Pending"
                                  ? "status-pending"
                                  : "status-progress"
                              }`}>
                                {request.status}
                              </span>
                            </td>
                            <td>
                              <button
                                className="designer-small-btn"
                                onClick={() => {
                                  setSelectedOrderId(request.id);
                                  changeSection("requests");
                                }}
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </>
            )}

            {activeSection === "requests" && (
              <section className="designer-content-card">
                <div className="designer-section-heading">
                  <div>
                    <h2>Assigned Customer Requests</h2>
                    <p>Real orders retrieved from the backend.</p>
                  </div>
                  <span className="designer-request-count">
                    {totalRequests} Orders
                  </span>
                </div>

                <div className="designer-request-list">
                  {requests.map((request) => (
                    <div className="designer-request-row" key={request.id}>
                      <div>
                        <span className="designer-order-id">
                          {request.displayId}
                        </span>
                        <h3>{request.garment}</h3>
                        <p>
                          <UserRound size={15} />
                          {request.customer}
                        </p>
                        <small>{request.service}</small>
                      </div>

                      <div className="designer-request-meta">
                        <span>Deadline</span>
                        <strong>{request.deadline}</strong>
                      </div>

                      <span className={`designer-status ${
                        request.status === "Pending"
                          ? "status-pending"
                          : "status-progress"
                      }`}>
                        {request.status}
                      </span>

                      <button
                        className="designer-primary-btn"
                        onClick={() => {
                          setSelectedOrderId(request.id);
                          changeSection("measurements");
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeSection === "photos" && (
              <section className="designer-content-card">
                <div className="designer-section-heading">
                  <div>
                    <h2>Customer Reference Photos</h2>
                    <p>Photos uploaded by customers in Design Preferences.</p>
                  </div>
                </div>

                {renderOrderSelector()}

                <div className="designer-selected-customer">
                  <h3>{selectedOrder.customer}</h3>
                  <p>
                    {selectedOrder.displayId} · {selectedOrder.garment}
                  </p>
                </div>

                {selectedOrder.referenceImage ? (
                  <div className="designer-photo-grid">
                    <div className="designer-photo-card">
                      <img
                        src={selectedOrder.referenceImage}
                        alt="Customer reference design"
                      />
                      <div>
                        <h4>
                          {selectedOrder.referenceImageName ||
                            "Customer Reference Design"}
                        </h4>
                        <button
                          className="designer-text-btn"
                          onClick={() =>
                            setPreviewImage(selectedOrder.referenceImage)
                          }
                        >
                          <Eye size={15} /> View Photo
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p>
                    This customer has not uploaded a reference photo.
                  </p>
                )}
              </section>
            )}

            {activeSection === "measurements" && (
              <section className="designer-content-card">
                <div className="designer-section-heading">
                  <div>
                    <h2>Customer Measurements & Requirements</h2>
                    <p>Review the customer's saved details.</p>
                  </div>
                </div>

                {renderOrderSelector()}
                {renderCustomerSummary()}

                <h3 className="designer-subheading">Body Measurements</h3>

                <div className="designer-measurement-grid">
                  {Object.entries(selectedOrder.measurements)
                    .filter(([, value]) => value)
                    .map(([name, value]) => (
                      <div className="designer-measurement-item" key={name}>
                        <span>{name.replace(/([A-Z])/g, " $1")}</span>
                        <strong>{value}</strong>
                      </div>
                    ))}
                </div>

                {Object.values(selectedOrder.measurements).every(
                  (value) => !value
                ) && (
                  <p>
                    Measurements are not included in the admin order response.
                    They need to be fetched from the measurement records.
                  </p>
                )}

                <div className="designer-requirements-box">
                  <h3>Customer Design Preferences</h3>
                  <p>
                    <strong>Neckline:</strong> {selectedOrder.neckline}
                  </p>
                  <p>
                    <strong>Sleeves:</strong> {selectedOrder.sleeves}
                  </p>
                  <p>
                    <strong>Preferred Fit:</strong> {selectedOrder.fit}
                  </p>
                  <p>
                    <strong>Special Instructions:</strong>{" "}
                    {selectedOrder.requirements}
                  </p>
                </div>
              </section>
            )}

            {activeSection === "studio" && (
              <section className="designer-content-card">
                <div className="designer-section-heading">
                  <div>
                    <h2>Design Studio</h2>
                    <p>Prepare a design for the selected customer.</p>
                  </div>
                </div>

                {renderOrderSelector()}

                <div className="designer-design-customer">
                  <div>
                    <span>Customer</span>
                    <strong>{selectedOrder.customer}</strong>
                  </div>
                  <div>
                    <span>Order</span>
                    <strong>{selectedOrder.displayId}</strong>
                  </div>
                  <div>
                    <span>Garment</span>
                    <strong>{selectedOrder.garment}</strong>
                  </div>
                </div>

                <div className="designer-upload-area">
                  {designFiles[selectedOrder.id] ? (
                    <img
                      className="designer-upload-preview"
                      src={designFiles[selectedOrder.id]}
                      alt="Uploaded designer draft"
                    />
                  ) : (
                    <div className="designer-upload-placeholder">
                      <FileImage size={45} />
                      <h3>Upload Completed Design</h3>
                      <p>
                        Select an image of the design created for this customer.
                      </p>
                    </div>
                  )}

                  <label className="designer-primary-btn designer-file-label">
                    <Upload size={17} />
                    {designFiles[selectedOrder.id]
                      ? "Change Design"
                      : "Choose Design Image"}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleDesignUpload}
                    />
                  </label>
                </div>

                <div className="designer-design-actions">
                  <button
                    className="designer-primary-btn"
                    disabled={!designFiles[selectedOrder.id]}
                    onClick={() => handleSendApproval(selectedOrder.id)}
                  >
                    <Send size={16} />
                    Send Design for Approval
                  </button>
                  <span>
                    Current status:{" "}
                    <strong>
                      {approvalStatuses[selectedOrder.id] || "Not Sent"}
                    </strong>
                  </span>
                </div>
              </section>
            )}

            {activeSection === "approval" && (
              <section className="designer-content-card">
                <div className="designer-section-heading">
                  <div>
                    <h2>Design Approval Status</h2>
                    <p>View the current designer-side approval status.</p>
                  </div>
                </div>

                <div className="designer-table-wrapper">
                  <table className="designer-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Garment</th>
                        <th>Design</th>
                        <th>Approval Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.map((request) => (
                        <tr key={request.id}>
                          <td>{request.displayId}</td>
                          <td>{request.customer}</td>
                          <td>{request.garment}</td>
                          <td>
                            {designFiles[request.id] ? (
                              <button
                                className="designer-text-btn"
                                onClick={() =>
                                  setPreviewImage(designFiles[request.id])
                                }
                              >
                                <Eye size={15} /> Preview
                              </button>
                            ) : (
                              "Not Uploaded"
                            )}
                          </td>
                          <td>
                            <span className="designer-status status-pending">
                              {approvalStatuses[request.id] || "Not Sent"}
                            </span>
                          </td>
                          <td>
                            <button
                              className="designer-small-btn"
                              onClick={() => {
                                setSelectedOrderId(request.id);
                                changeSection("studio");
                              }}
                            >
                              Manage
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        )}

        <div className="designer-dashboard-note">
          <CheckCircle size={18} />
          <p>
            <strong>Backend Connection:</strong> Customer orders and saved
            design preferences are loaded from the database. Designer
            uploads and approval statuses are currently temporary.
          </p>
        </div>
      </main>

      <footer className="designer-footer">
        <p>© 2026 Designer Panel. All rights reserved.</p>
      </footer>

      {previewImage && (
        <div
          className="designer-image-modal"
          onClick={() => setPreviewImage(null)}
        >
          <button
            className="designer-modal-close"
            onClick={() => setPreviewImage(null)}
          >
            <X size={22} />
          </button>
          <img
            src={previewImage}
            alt="Design preview"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default DesignerDashboard;
