const init = () => {
	const tables = document.querySelectorAll(
		'.mw-parser-output > table.wikitable, ' +
		'.mw-parser-output > table.mw-datatable, ' +
		'.mw-body-content > table.wikitable, ' +
		'.mw-body-content > table.mw-datatable'
	);

	Array.from( tables ).forEach( ( table ) => {
		const parent = table.parentElement;
		const styles = window.getComputedStyle( table );
		const isFloat = styles.getPropertyValue( 'float' ) === 'right' ||
			styles.getPropertyValue( 'float' ) === 'left';

		// Keep nested and floated tables in their existing layout.
		if ( !parent || parent.matches( '.noresize, .cu-table-scroll' ) ||
			parent.closest( 'table' ) || isFloat ) {
			return;
		}

		const wrapper = document.createElement( 'div' );
		wrapper.classList.add( 'cu-table-scroll' );
		parent.insertBefore( wrapper, table );
		wrapper.appendChild( table );
	} );
};

module.exports = {
	init
};
