const PracticeCardWidth = 232;
const PracticeHeaderHeight = 44;
const PracticeFieldHeight = 28;

function practiceCardHeight(entity) {
  return PracticeHeaderHeight + Math.max(entity.attributes.length, 1) * PracticeFieldHeight + 20;
}

function practiceText(value, maxLength = 28) {
  const text = String(value || "");
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function PracticeWorkspace() {
  const [activeTool, setActiveTool] = React.useState("er");
  const [entities, setEntities] = React.useState([]);
  const [relationships, setRelationships] = React.useState([]);
  const [selectedEntityId, setSelectedEntityId] = React.useState("");
  const [relationForm, setRelationForm] = React.useState({
    sourceId: "",
    targetId: "",
    label: "liên kết",
    sourceCardinality: "1",
    targetCardinality: "N",
  });
  const [status, setStatus] = React.useState("");
  const svgRef = React.useRef(null);
  const dragRef = React.useRef(null);
  const nextEntityId = React.useRef(0);
  const nextRelationId = React.useRef(0);

  const selectedEntity =
    entities.find((entity) => entity.id === selectedEntityId) || null;

  const addEntity = () => {
    const id = `entity-${++nextEntityId.current}`;
    const index = entities.length;
    const entity = {
      id,
      name: `Bảng ${index + 1}`,
      attributes: ["id INT (PK)"],
      x: 180 + (index % 3) * 300,
      y: 150 + Math.floor(index / 3) * 250,
    };
    setEntities((current) => [...current, entity]);
    setRelationForm((current) => {
      const sourceIsValid = entities.some((item) => item.id === current.sourceId);
      const sourceId = sourceIsValid ? current.sourceId : id;
      const targetIsValid = entities.some(
        (item) => item.id === current.targetId && item.id !== sourceId
      );
      const targetId = targetIsValid
        ? current.targetId
        : entities.find((item) => item.id !== sourceId)?.id || id;
      return { ...current, sourceId, targetId };
    });
    setSelectedEntityId(id);
    setStatus("");
  };

  const updateEntity = (entityId, updates) => {
    setEntities((current) =>
      current.map((entity) =>
        entity.id === entityId ? { ...entity, ...updates } : entity
      )
    );
  };

  const addAttribute = () => {
    if (!selectedEntity) return;
    updateEntity(selectedEntity.id, {
      attributes: [...selectedEntity.attributes, "thuoc_tinh TEXT"],
    });
  };

  const updateAttribute = (index, value) => {
    if (!selectedEntity) return;
    const attributes = [...selectedEntity.attributes];
    attributes[index] = value;
    updateEntity(selectedEntity.id, { attributes });
  };

  const removeAttribute = (index) => {
    if (!selectedEntity) return;
    updateEntity(selectedEntity.id, {
      attributes: selectedEntity.attributes.filter(
        (_, attributeIndex) => attributeIndex !== index
      ),
    });
  };

  const removeEntity = () => {
    if (!selectedEntity) return;
    const removedId = selectedEntity.id;
    const remainingEntities = entities.filter(
      (entity) => entity.id !== removedId
    );
    setEntities((current) =>
      current.filter((entity) => entity.id !== removedId)
    );
    setRelationships((current) =>
      current.filter(
        (relationship) =>
          relationship.sourceId !== removedId &&
          relationship.targetId !== removedId
      )
    );
    setSelectedEntityId("");
    setRelationForm((current) => ({
      ...current,
      sourceId: remainingEntities[0]?.id || "",
      targetId: remainingEntities[1]?.id || remainingEntities[0]?.id || "",
    }));
  };

  const clearDiagram = () => {
    setEntities([]);
    setRelationships([]);
    setSelectedEntityId("");
    setRelationForm({
      sourceId: "",
      targetId: "",
      label: "liên kết",
      sourceCardinality: "1",
      targetCardinality: "N",
    });
    setStatus("");
  };

  const addRelationship = (event) => {
    event.preventDefault();
    const { sourceId, targetId, label } = relationForm;
    if (
      !entities.some((entity) => entity.id === sourceId) ||
      !entities.some((entity) => entity.id === targetId) ||
      sourceId === targetId ||
      !label.trim()
    ) {
      setStatus("Chọn hai bảng khác nhau và nhập tên quan hệ.");
      return;
    }

    setRelationships((current) => [
      ...current,
      {
        id: `relation-${++nextRelationId.current}`,
        sourceId,
        targetId,
        label: label.trim(),
        sourceCardinality: relationForm.sourceCardinality,
        targetCardinality: relationForm.targetCardinality,
      },
    ]);
    setStatus("");
  };

  const getSvgPoint = (event) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(svg.getScreenCTM().inverse());
  };

  const startDragging = (event, entity) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    setSelectedEntityId(entity.id);
    const point = getSvgPoint(event);
    if (!point) return;
    dragRef.current = {
      entityId: entity.id,
      offsetX: entity.x - point.x,
      offsetY: entity.y - point.y,
    };
    svgRef.current.setPointerCapture(event.pointerId);
  };

  const moveEntity = (event) => {
    if (!dragRef.current) return;
    const point = getSvgPoint(event);
    if (!point) return;
    const { entityId, offsetX, offsetY } = dragRef.current;
    updateEntity(entityId, {
      x: Math.max(PracticeCardWidth / 2 + 8, Math.min(992 - PracticeCardWidth / 2, point.x + offsetX)),
      y: Math.max(65, Math.min(575, point.y + offsetY)),
    });
  };

  const stopDragging = (event) => {
    dragRef.current = null;
    if (svgRef.current?.hasPointerCapture(event.pointerId)) {
      svgRef.current.releasePointerCapture(event.pointerId);
    }
  };

  const moveEntityWithKeyboard = (event, entity) => {
    const movements = {
      ArrowLeft: [-10, 0],
      ArrowRight: [10, 0],
      ArrowUp: [0, -10],
      ArrowDown: [0, 10],
    };
    const movement = movements[event.key];
    if (!movement) return;
    event.preventDefault();
    setSelectedEntityId(entity.id);
    updateEntity(entity.id, {
      x: Math.max(PracticeCardWidth / 2 + 8, Math.min(992 - PracticeCardWidth / 2, entity.x + movement[0])),
      y: Math.max(65, Math.min(575, entity.y + movement[1])),
    });
  };

  const downloadDiagram = () => {
    const svg = svgRef.current;
    if (!svg) {
      setStatus("Không tìm thấy sơ đồ để chụp.");
      return;
    }

    setStatus("Đang tạo ảnh sơ đồ...");
    try {
      const clone = svg.cloneNode(true);
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", "2000");
      clone.setAttribute("height", "1280");

      const themeRoot = getComputedStyle(document.documentElement);
      const tokenNames = [
        "color-canvas",
        "color-surface-raised",
        "color-text",
        "color-text-secondary",
        "color-text-muted",
        "color-border",
        "color-primary",
        "color-primary-soft",
      ];
      const declarations = tokenNames
        .map((name) => `--${name}: ${themeRoot.getPropertyValue(`--${name}`).trim()};`)
        .join("");
      const themeStyle = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "style"
      );
      themeStyle.textContent = `:root { ${declarations} }`;
      clone.insertBefore(themeStyle, clone.firstChild);

      const imageSource = new Blob([new XMLSerializer().serializeToString(clone)], {
        type: "image/svg+xml;charset=utf-8",
      });
      const imageUrl = URL.createObjectURL(imageSource);
      const image = new Image();

      image.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 2000;
          canvas.height = 1280;
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Trình duyệt không hỗ trợ tạo ảnh.");
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            URL.revokeObjectURL(imageUrl);
            if (!blob) {
              setStatus("Không thể tạo ảnh PNG từ sơ đồ.");
              return;
            }
            const downloadUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = downloadUrl;
            link.download = "datalesson-er-diagram.png";
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
            setStatus("Đã tải sơ đồ ER dạng PNG.");
          }, "image/png");
        } catch (error) {
          URL.revokeObjectURL(imageUrl);
          setStatus(error.message || "Không thể tạo ảnh PNG.");
        }
      };
      image.onerror = () => {
        URL.revokeObjectURL(imageUrl);
        setStatus("Trình duyệt không thể kết xuất sơ đồ thành ảnh.");
      };
      image.src = imageUrl;
    } catch (error) {
      setStatus(error.message || "Không thể chụp sơ đồ.");
    }
  };

  const selectedRelationSource =
    entities.find((entity) => entity.id === relationForm.sourceId) ||
    entities[0];
  const selectedRelationTarget =
    entities.find((entity) => entity.id === relationForm.targetId) ||
    entities.find((entity) => entity.id !== selectedRelationSource?.id) ||
    entities[0];

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-5 sm:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Không lưu dữ liệu
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Khu vực thực hành
          </h2>
        </div>
        <button
          type="button"
          onClick={addEntity}
          className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          + Thêm bảng
        </button>
      </header>

      <div className="px-6 pt-5 sm:px-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Công cụ thực hành">
          <button
            type="button"
            role="tab"
            aria-selected={activeTool === "er"}
            onClick={() => setActiveTool("er")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTool === "er"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Vẽ mô hình ER
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTool === "sql"}
            onClick={() => setActiveTool("sql")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTool === "sql"
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Thực hành SQL
          </button>
        </div>
      </div>

      {activeTool === "sql" ? (
        <div
          role="tabpanel"
          className="m-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center sm:m-8"
        >
          <p className="text-lg font-semibold text-slate-800">
            Phòng thực hành SQL
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Công cụ SQL sẽ được bổ sung sau. Hiện tại chưa có dữ liệu hoặc câu
            lệnh nào được lưu.
          </p>
        </div>
      ) : (
        <div role="tabpanel" className="space-y-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-sm text-slate-600">
              Thêm bảng, sửa thuộc tính và kéo các bảng để sắp xếp sơ đồ. Nội
              dung chỉ tồn tại trong phiên hiện tại.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={downloadDiagram}
                disabled={!entities.length}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Chụp sơ đồ PNG
              </button>
              <button
                type="button"
                onClick={clearDiagram}
                disabled={!entities.length}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Xóa sơ đồ
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <svg
              ref={svgRef}
              viewBox="0 0 1000 640"
              role="application"
              aria-label="Khung vẽ mô hình ER; kéo bảng để di chuyển"
              className="er-diagram block w-full"
              onPointerMove={moveEntity}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
              onPointerLeave={(event) => {
                if (dragRef.current && !svgRef.current?.hasPointerCapture(event.pointerId)) {
                  dragRef.current = null;
                }
              }}
            >
              <defs>
                <pattern id="er-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="var(--color-border)" opacity=".65" />
                </pattern>
              </defs>
              <rect width="1000" height="640" fill="var(--color-canvas)" />
              <rect width="1000" height="640" fill="url(#er-grid)" />

              {relationships.map((relationship) => {
                const source = entities.find(
                  (entity) => entity.id === relationship.sourceId
                );
                const target = entities.find(
                  (entity) => entity.id === relationship.targetId
                );
                if (!source || !target) return null;

                const dx = target.x - source.x;
                const dy = target.y - source.y;
                const sourceRatio = Math.min(
                  (PracticeCardWidth / 2) / Math.max(Math.abs(dx), 0.001),
                  (practiceCardHeight(source) / 2) / Math.max(Math.abs(dy), 0.001)
                );
                const targetRatio = Math.min(
                  (PracticeCardWidth / 2) / Math.max(Math.abs(dx), 0.001),
                  (practiceCardHeight(target) / 2) / Math.max(Math.abs(dy), 0.001)
                );
                const startX = source.x + dx * sourceRatio;
                const startY = source.y + dy * sourceRatio;
                const endX = target.x - dx * targetRatio;
                const endY = target.y - dy * targetRatio;
                const middleX = (startX + endX) / 2;
                const middleY = (startY + endY) / 2;
                const labelWidth = Math.max(82, relationship.label.length * 8 + 22);

                return (
                  <g key={relationship.id}>
                    <path
                      d={`M ${startX} ${startY} L ${endX} ${endY}`}
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="3"
                    />
                    <text
                      x={startX + (endX - startX) * 0.18}
                      y={startY + (endY - startY) * 0.18 - 8}
                      fill="var(--color-text-secondary)"
                      fontSize="16"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {relationship.sourceCardinality}
                    </text>
                    <text
                      x={startX + (endX - startX) * 0.82}
                      y={startY + (endY - startY) * 0.82 - 8}
                      fill="var(--color-text-secondary)"
                      fontSize="16"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {relationship.targetCardinality}
                    </text>
                    <rect
                      x={middleX - labelWidth / 2}
                      y={middleY - 15}
                      width={labelWidth}
                      height="30"
                      rx="15"
                      fill="var(--color-surface-raised)"
                      stroke="var(--color-primary)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={middleX}
                      y={middleY + 5}
                      fill="var(--color-text)"
                      fontSize="14"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {practiceText(relationship.label, 24)}
                    </text>
                  </g>
                );
              })}

              {entities.map((entity) => {
                const height = practiceCardHeight(entity);
                const isSelected = entity.id === selectedEntityId;
                return (
                  <g
                    key={entity.id}
                    transform={`translate(${entity.x - PracticeCardWidth / 2} ${entity.y - height / 2})`}
                    role="group"
                    aria-label={`Bảng ${entity.name}; kéo để di chuyển`}
                    tabIndex="0"
                    onPointerDown={(event) => startDragging(event, entity)}
                    onKeyDown={(event) => moveEntityWithKeyboard(event, entity)}
                    style={{ cursor: "move", touchAction: "none" }}
                  >
                    <rect
                      width={PracticeCardWidth}
                      height={height}
                      rx="14"
                      fill="var(--color-surface-raised)"
                      stroke={isSelected ? "var(--color-primary)" : "var(--color-border)"}
                      strokeWidth={isSelected ? "3" : "1.5"}
                    />
                    <path
                      d={`M 14 0 H ${PracticeCardWidth - 14} Q ${PracticeCardWidth} 0 ${PracticeCardWidth} 14 V ${PracticeHeaderHeight} H 0 V 14 Q 0 0 14 0`}
                      fill="var(--color-primary-soft)"
                    />
                    <text
                      x="16"
                      y="28"
                      fill="var(--color-text)"
                      fontSize="16"
                      fontWeight="700"
                    >
                      {practiceText(entity.name, 24)}
                    </text>
                    {entity.attributes.length ? (
                      entity.attributes.map((attribute, index) => (
                        <text
                          key={`${entity.id}-attribute-${index}`}
                          x="16"
                          y={PracticeHeaderHeight + 24 + index * PracticeFieldHeight}
                          fill="var(--color-text-secondary)"
                          fontSize="14"
                        >
                          {practiceText(attribute, 30)}
                        </text>
                      ))
                    ) : (
                      <text
                        x="16"
                        y={PracticeHeaderHeight + 24}
                        fill="var(--color-text-muted)"
                        fontSize="14"
                      >
                        Chưa có thuộc tính
                      </text>
                    )}
                  </g>
                );
              })}

              {!entities.length && (
                <text
                  x="500"
                  y="320"
                  fill="var(--color-text-muted)"
                  fontSize="20"
                  textAnchor="middle"
                >
                  Chọn “Thêm bảng” để bắt đầu vẽ mô hình ER
                </text>
              )}
            </svg>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">Thuộc tính bảng</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Chọn bảng trên sơ đồ để chỉnh sửa.
                  </p>
                </div>
                {selectedEntity && (
                  <button
                    type="button"
                    onClick={removeEntity}
                    className="text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Xóa bảng
                  </button>
                )}
              </div>

              {selectedEntity ? (
                <div className="mt-4 space-y-4">
                  <label className="block text-sm font-medium text-slate-700">
                    Tên bảng
                    <input
                      value={selectedEntity.name}
                      onChange={(event) =>
                        updateEntity(selectedEntity.id, { name: event.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-700">Các thuộc tính</p>
                    {selectedEntity.attributes.map((attribute, index) => (
                      <div
                        key={`${selectedEntity.id}-edit-${index}`}
                        className="flex gap-2"
                      >
                        <input
                          value={attribute}
                          onChange={(event) =>
                            updateAttribute(index, event.target.value)
                          }
                          aria-label={`Thuộc tính ${index + 1}`}
                          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeAttribute(index)}
                          aria-label={`Xóa thuộc tính ${index + 1}`}
                          className="rounded-lg border border-slate-300 px-3 text-slate-600 hover:bg-slate-50"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addAttribute}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      + Thêm thuộc tính
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500">
                  Chưa có bảng nào được chọn.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-900">Tạo quan hệ</h3>
              <form onSubmit={addRelationship} className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Bảng thứ nhất
                    <select
                      value={selectedRelationSource?.id || ""}
                      onChange={(event) =>
                        setRelationForm((current) => ({
                          ...current,
                          sourceId: event.target.value,
                        }))
                      }
                      disabled={!entities.length}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                    >
                      {entities.map((entity) => (
                        <option key={entity.id} value={entity.id}>
                          {entity.name || "Bảng chưa đặt tên"}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Bảng thứ hai
                    <select
                      value={selectedRelationTarget?.id || ""}
                      onChange={(event) =>
                        setRelationForm((current) => ({
                          ...current,
                          targetId: event.target.value,
                        }))
                      }
                      disabled={entities.length < 2}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                    >
                      {entities.map((entity) => (
                        <option key={entity.id} value={entity.id}>
                          {entity.name || "Bảng chưa đặt tên"}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
                  <label className="block text-sm font-medium text-slate-700">
                    Tên quan hệ
                    <input
                      value={relationForm.label}
                      onChange={(event) =>
                        setRelationForm((current) => ({
                          ...current,
                          label: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Bội số 1
                    <select
                      value={relationForm.sourceCardinality}
                      onChange={(event) =>
                        setRelationForm((current) => ({
                          ...current,
                          sourceCardinality: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                    >
                      {["1", "N"].map((value) => (
                        <option key={value} value={value}>{value}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Bội số 2
                    <select
                      value={relationForm.targetCardinality}
                      onChange={(event) =>
                        setRelationForm((current) => ({
                          ...current,
                          targetCardinality: event.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                    >
                      {["1", "N"].map((value) => (
                        <option key={value} value={value}>{value}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={entities.length < 2}
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  + Thêm quan hệ
                </button>
              </form>

              {relationships.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {relationships.map((relationship) => (
                    <li
                      key={relationship.id}
                      className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700"
                    >
                      <span>
                        {entities.find((entity) => entity.id === relationship.sourceId)?.name}
                        {" — "}{relationship.label}{" — "}
                        {entities.find((entity) => entity.id === relationship.targetId)?.name}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRelationships((current) =>
                            current.filter((item) => item.id !== relationship.id)
                          )
                        }
                        aria-label={`Xóa quan hệ ${relationship.label}`}
                        className="shrink-0 font-semibold text-red-600"
                      >
                        Xóa
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {status && (
            <p role="status" className="text-sm font-medium text-slate-600">
              {status}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

window.DataLessonPracticeContent = PracticeWorkspace;
