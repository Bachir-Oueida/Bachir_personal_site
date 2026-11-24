import properties from "../data/properties";

// A listing page is worth indexing only when it has real content.
export function isIndexableProperty(property) {
  return (
    Boolean(property.address) &&
    (property.description || "").length >= 100 &&
    (property.images || []).length > 0
  );
}

export function countByStatus(status) {
  return properties.filter((p) => p.status === status).length;
}
