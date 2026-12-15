const initTables = require( '../../../resources/skins.continuum.js/tables.js' ).init;

describe( 'tables', () => {
	test( 'wraps special page data tables without changing the table element', () => {
		document.body.innerHTML = '<div id="mw-content-text" class="mw-body-content">' +
			'<table class="mw-datatable listfiles"><tbody><tr><td>File</td></tr></tbody></table>' +
			'</div>';

		initTables();

		const wrapper = document.querySelector( '#mw-content-text > .cu-table-scroll' );
		expect( wrapper ).not.toBeNull();
		expect( wrapper.firstElementChild.matches( 'table.mw-datatable.listfiles' ) ).toBe( true );
	} );

	test( 'wraps article tables only once', () => {
		document.body.innerHTML = '<div class="mw-parser-output">' +
			'<table class="wikitable"><tbody><tr><td>Article</td></tr></tbody></table>' +
			'</div>';

		initTables();
		initTables();

		expect( document.querySelectorAll( '.cu-table-scroll' ) ).toHaveLength( 1 );
		expect( document.querySelector( '.cu-table-scroll > table.wikitable' ) ).not.toBeNull();
	} );

	test( 'leaves nested, floated, and noresize tables alone', () => {
		document.body.innerHTML = '<div class="mw-parser-output">' +
			'<table class="wikitable" style="float:right"><tbody><tr><td>Float</td></tr></tbody></table>' +
			'<div class="noresize"><table class="wikitable"><tbody><tr><td>Fixed</td></tr></tbody></table></div>' +
			'<table><tbody><tr><td><table class="wikitable"><tbody><tr><td>Nested</td></tr></tbody></table></td></tr></tbody></table>' +
			'</div>';

		initTables();

		expect( document.querySelectorAll( '.cu-table-scroll' ) ).toHaveLength( 0 );
	} );
} );
