import { css, unsafeCSS } from 'lit';
import dtStyles from 'datatables.net-dt/css/dataTables.dataTables.css';
import responsiveStyles from 'datatables.net-responsive-dt/css/responsive.dataTables.css';

export const styles = css`
  :host {
    display: block;
  }
  ${unsafeCSS(dtStyles)}
  ${unsafeCSS(responsiveStyles)}

  table.dataTable {
    width: 100% !important;
    margin: 0 !important;
    background-color: var(--card-background-color);
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family, inherit);
  }

  .card-content {
    padding: 16px;
  }

  #table-container {
    width: 100%;
    overflow: hidden;
  }

  table.dataTable thead th {
    border-bottom: 1px solid var(--divider-color);
    color: var(--secondary-text-color);
    text-align: left !important;
    font-weight: 500;
    padding: 16px 24px 16px 8px !important;
    font-size: 0.9em;
    text-transform: uppercase;
    position: relative;
    vertical-align: middle !important;
    cursor: pointer;
    transition:
      background-color 0.2s,
      color 0.2s;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  table.dataTable thead th:hover {
    background-color: var(--secondary-background-color);
    color: var(--primary-text-color);
  }

  table.dataTable thead th:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: -2px;
  }

  table.dataTable thead th.dt-ordering-asc,
  table.dataTable thead th.dt-ordering-desc {
    color: var(--primary-color);
  }

  table.dataTable thead th.dt-type-numeric {
    text-align: right !important;
    padding: 16px 24px 16px 8px !important;
    vertical-align: middle !important;
  }

  table.dataTable thead th div.dt-column-header {
    align-items: center !important;
  }

  table.dataTable td {
    border-bottom: 1px solid var(--divider-color);
    padding: 16px 24px 16px 8px !important;
    vertical-align: middle;
  }

  table.dataTable td.dt-type-numeric {
    text-align: right !important;
    padding: 16px 24px 16px 8px !important;
  }

  table.dataTable tbody tr {
    transition: background-color 0.2s;
  }

  table.dataTable tbody tr:hover {
    background-color: var(--secondary-background-color) !important;
  }

  .cell-entity,
  .cell-device {
    cursor: pointer;
  }

  .cell-entity:hover,
  .cell-device:hover {
    text-decoration: underline;
  }

  .cell-entity:focus-visible,
  .cell-device:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: -2px;
    text-decoration: underline;
  }

  /* DataTables 2.x Layout styling */
  .dt-container {
    padding: 0;
    display: flex;
    flex-direction: column;
    margin-bottom: 8px;
  }

  .dt-layout-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  .dt-layout-row.dt-layout-table {
    display: block;
    margin: 16px 0;
  }

  .dt-layout-cell {
    display: flex;
    align-items: center;
  }

  .dt-layout-cell.dt-start {
    justify-content: flex-start;
  }

  .dt-layout-cell.dt-end {
    justify-content: flex-end;
  }

  .dt-search,
  .dataTables_wrapper .dataTables_filter {
    display: flex;
    align-items: center;
    color: var(--secondary-text-color);
    position: relative;
  }

  .dt-search::after,
  .dataTables_wrapper .dataTables_filter::after {
    content: '';
    position: absolute;
    left: 20px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    background-color: var(--secondary-text-color);
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z'/%3E%3C/svg%3E");
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-size: contain;
    mask-size: contain;
    transition: background-color 0.2s;
    pointer-events: none;
    z-index: 2;
  }

  .dt-search:focus-within::after,
  .dataTables_wrapper .dataTables_filter:focus-within::after {
    background-color: var(--primary-color);
  }

  .dt-search input,
  .dataTables_wrapper .dataTables_filter input {
    color: var(--primary-text-color);
    background-color: var(--secondary-background-color);
    border: none;
    border-bottom: 1px solid var(--secondary-text-color);
    border-radius: 4px 4px 0 0;
    padding: 8px 32px 8px 36px;
    margin-left: 8px;
    outline: none;
    transition: border-bottom-color 0.2s;
    height: 40px;
    box-sizing: border-box;
  }

  .dt-search-clear {
    position: absolute;
    right: 8px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: var(--secondary-text-color);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    transition:
      background-color 0.2s,
      color 0.2s;
    outline: none;
    z-index: 3;
  }

  .dt-search-clear:hover {
    background-color: var(--secondary-background-color);
    color: var(--primary-text-color);
  }

  .dt-search-clear:focus-visible {
    outline: 2px solid var(--primary-color);
  }

  .dt-empty-clear {
    color: var(--primary-color, #03a9f4);
    cursor: pointer;
    text-decoration: underline;
    margin-left: 6px;
    outline: none;
  }

  .dt-empty-clear:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
    border-radius: 2px;
  }

  /* Hide the WebKit-native search cancel button to prevent duplicate close icons */
  .dt-search input[type='search']::-webkit-search-cancel-button,
  .dataTables_wrapper .dataTables_filter input[type='search']::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
    display: none;
  }

  .dt-search input:focus,
  .dataTables_wrapper .dataTables_filter input:focus {
    border-bottom: 2px solid var(--primary-color);
  }

  .dt-length,
  .dataTables_wrapper .dataTables_length {
    display: flex;
    align-items: center;
    color: var(--secondary-text-color);
  }

  .dt-length select,
  .dataTables_wrapper .dataTables_length select {
    color: var(--primary-text-color);
    background-color: var(--secondary-background-color);
    border: none;
    border-bottom: 1px solid var(--secondary-text-color);
    border-radius: 4px 4px 0 0;
    padding: 4px 8px;
    margin: 0 8px;
    outline: none;
    transition: border-bottom-color 0.2s;
  }

  .dt-length select:focus,
  .dataTables_wrapper .dataTables_length select:focus,
  .dt-length select:focus-visible,
  .dataTables_wrapper .dataTables_length select:focus-visible {
    border-bottom: 2px solid var(--primary-color);
  }

  .dt-info,
  .dataTables_wrapper .dataTables_info {
    color: var(--secondary-text-color) !important;
    font-size: 0.9em;
    padding: 0;
  }

  .dt-paging,
  .dataTables_wrapper .dataTables_paginate {
    color: var(--secondary-text-color) !important;
    padding: 0;
    display: flex;
    align-items: center;
  }

  .dt-paging-button,
  .dataTables_wrapper .dataTables_paginate .paginate_button {
    color: var(--primary-text-color) !important;
    border: 1px solid transparent !important;
    border-radius: 4px;
    padding: 4px 12px;
    margin-left: 4px;
    cursor: pointer;
    background: transparent !important;
    transition:
      background-color 0.2s,
      border-color 0.2s,
      color 0.2s;
  }

  .dt-paging-button:focus-visible,
  .dataTables_wrapper .dataTables_paginate .paginate_button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: -2px;
  }

  .dt-paging-button.current,
  .dataTables_wrapper .dataTables_paginate .paginate_button.current {
    background: var(--primary-color) !important;
    color: var(--text-primary-color) !important;
    border: 1px solid var(--primary-color) !important;
  }

  .dt-paging-button:hover,
  .dataTables_wrapper .dataTables_paginate .paginate_button:hover {
    background: var(--secondary-background-color) !important;
    color: var(--primary-text-color) !important;
    border: 1px solid var(--divider-color) !important;
  }

  .dt-paging-button.disabled,
  .dataTables_wrapper .dataTables_paginate .paginate_button.disabled,
  .dt-paging-button.disabled:hover,
  .dataTables_wrapper .dataTables_paginate .paginate_button.disabled:hover {
    color: var(--disabled-text-color) !important;
    cursor: default;
    background: transparent !important;
    border: 1px solid transparent !important;
  }

  /* Override DataTables 2.x default sorting icons positioning */
  table.dataTable thead th .dt-column-order {
    position: absolute !important;
    right: 8px !important;
    left: auto !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
  }

  table.dataTable thead th::before,
  table.dataTable thead th::after {
    right: 8px !important;
    left: auto !important;
    position: absolute;
  }

  /* Responsive styling adjustments */
  @media screen and (max-width: 600px) {
    .dt-layout-row {
      flex-direction: column;
      gap: 8px;
    }

    .dt-layout-cell {
      justify-content: center !important;
      width: 100%;
    }

    .dataTables_wrapper .dataTables_filter,
    .dataTables_wrapper .dataTables_length,
    .dataTables_wrapper .dataTables_info,
    .dataTables_wrapper .dataTables_paginate {
      float: none;
      text-align: center;
    }
    .dataTables_wrapper .dataTables_filter input {
      margin-left: 0;
      width: 100%;
      box-sizing: border-box;
    }
  }
`;
