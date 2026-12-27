import { useCallback, useMemo, useState } from "react";
import { dataCategories, dataPermissions } from "../../api/mockPermissions";
import type { CheckState } from "../../common/accordion";

/** Enabled permissions, the key is the id of the permission */
type PermissionsFormState = Record<number, boolean>;

const buildInitialFormState = (): PermissionsFormState =>
  Object.fromEntries(dataPermissions.map(({ id, enabled }) => [id, enabled]));

/** Checkbox of a category according to the permissions inside */
const getCheckState = (permissions: { isEnabled: boolean }[]): CheckState => {
  if (permissions.every(({ isEnabled }) => isEnabled)) return "checked";
  if (permissions.some(({ isEnabled }) => isEnabled)) return "indeterminate";
  return "unchecked";
};

/**
 * State of the form with permissions, grouped by categories.
 * Third party state libs are not used here to avoid unnecessary dependencies in the demo project.
 */
const usePermissionsForm = () => {
  const [formState, setFormState] = useState(buildInitialFormState);

  const categories = useMemo(
    () =>
      dataCategories.map(({ id, name }) => {
        const permissions = dataPermissions
          .filter(({ categoryId }) => categoryId === id)
          .map((permission) => ({
            id: permission.id,
            name: permission.name,
            isEnabled: formState[permission.id],
          }));

        return { id, name, permissions, checked: getCheckState(permissions) };
      }),
    [formState],
  );

  const changePermission = useCallback(
    (id: number, isEnabled: boolean) =>
      setFormState((s) => ({ ...s, [id]: isEnabled })),
    [],
  );

  /** Changes all permissions of the category */
  const changeCategory = useCallback(
    (categoryId: number, isEnabled: boolean) =>
      setFormState((s) => ({
        ...s,
        ...Object.fromEntries(
          dataPermissions
            .filter((permission) => permission.categoryId === categoryId)
            .map(({ id }) => [id, isEnabled]),
        ),
      })),
    [],
  );

  return { categories, changePermission, changeCategory };
};

export { usePermissionsForm };
