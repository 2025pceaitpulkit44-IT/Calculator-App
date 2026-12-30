from flask import Flask, request,render_template
app=Flask(__name__)

@app.route('/')
def show():
    return render_template('index.html')

@app.route('/calculate',methods=['POST'])
def calculate():
    data=request.get_json()
    expression=data['expression']
    try:
        result=eval(expression)
        return {'result': result}
    except:
        return {'error': 'Invalid expression'}  

if __name__ == '__main__':
    app.run(debug=True)
