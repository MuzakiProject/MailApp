const template = document.createElement('template');

template.innerHTML = `
  <div class="mail-page min-w-0 px-2 pt-4">
    <section class="overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm">

      <!-- Toolbar -->
      <div
        class="
          flex flex-wrap items-center justify-between gap-3
          border-b border-gray-200
          px-4 py-3
        "
      >
        <div class="flex items-center gap-3">
          <input
            type="checkbox"
            class="h-4 w-4 cursor-pointer accent-black"
            aria-label="Select all mails"
          />

          <button
            type="button"
            class="
              rounded-md border border-gray-300
              px-3 py-2
              text-sm
              transition
              hover:bg-gray-100
            "
          >
            Delete
          </button>
        </div>

        <button
          type="button"
          class="
            rounded-md
            bg-black
            px-4 py-2
            text-sm text-white
            transition
            hover:bg-gray-800
          "
        >
          Write
        </button>
      </div>

      <!-- Mail Table -->
      <div class="overflow-x-auto">
        <table class="w-full table-fixed text-left">
          <tbody class="divide-y divide-gray-200">

            <tr
              class="
                cursor-pointer
                bg-white
                transition
                hover:bg-gray-50
              "
            >
              <td class="w-[56px] px-4 py-3 text-center">
                <input
                  type="checkbox"
                  class="h-4 w-4 cursor-pointer accent-black"
                  aria-label="Select mail"
                />
              </td>

              <td class="w-[25%] px-3 py-3 font-medium text-gray-900">
                Lorem Ipsum
              </td>

              <td class="min-w-0 px-3 py-3 text-gray-600">
                <p class="truncate">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </td>

              <td class="w-[180px] px-4 py-3 text-right text-sm text-gray-500">
                Senin, 20 Jan 2025
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    </section>
  </div>
`;

export default function Mail() {
    const fragment = template.content.cloneNode(true);
    return fragment;
}